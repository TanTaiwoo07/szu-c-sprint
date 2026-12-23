# 同步数据库升级与回滚

生产库为 `szu-c-progress`。[工作流](../../.github/workflows/cloudflare-sync.yml) 在 `main` 上串行处理变更。只改前端不触发此工作流。Worker 代码单独变更时只读检查数据库。迁移只接受当前目录下按顺序追加的 JSON 文件，禁止在生产库重跑 `worker/schema.sql`。

## 追加变更

第一条 `0001_history.json` 建立 `_szu_migrations` 记录序号、摘要、代码版本和恢复点索引，四张业务表保持原样。之后按四位连续编号追加，每个文件一项变更。已应用的文件不能改名、删除或修改含义。格式调整不会重复执行。每批最多 20 条。

例如，给存档更新时间增加索引，可新建 `0002_updated_index.json`。

```json
{"op":"create_index","table":"students","name":"students_updated","columns":["updated"]}
```

也支持 `add_column` 和 `create_table`。标识符使用小写字母、数字和下划线，列类型限 `INTEGER`、`TEXT`、`REAL`、`BLOB`。新增列允许为空。新表可用 `primaryKey` 指定单列主键。

```json
{"op":"add_column","table":"students","name":"display_name","type":"TEXT"}
```

```json
{"op":"create_table","table":"notes","primaryKey":"id","columns":[{"name":"id","type":"INTEGER"},{"name":"body","type":"TEXT"}]}
```

先在仓库根目录用 Node 24 测试。测试会先放入模拟账号、已登录会话和四科存档，再执行迁移并验证登录、读写与冲突处理。

```sh
npm ci --prefix .github/d1 --ignore-scripts
node --test .github/d1/*.test.mjs
node .github/scripts/worker-test.mjs worker
```

## 失败与撤销

- 迁移前检查现有结构、外键及历史摘要。从 D1 主库获取 [Time Travel 恢复点](https://developers.cloudflare.com/d1/reference/time-travel/)，在独立私有 KV `szu-sprint-recovery-points` 保存书签、UTC 时间、提交号与结构版本。恢复点保存失败就停止。公开仓库不保存账号、存档、SQL 导出或书签。
- 新变更与历史记录在一次 D1 批处理中提交。批内失败会整体回滚。网络超时或提交后检查失败时先核对线上结构和历史，再重跑同一次 Actions。已提交的步骤按摘要跳过。如果结构不一致，后续发布停止。
- 后端健康检查失败时，工作流尝试切回先前的代码版本。兼容旧代码的数据库扩展会保留。不要让新旧代码依赖互斥的表结构。
- 撤销已提交的最后一条有效变更时，先确认线上代码已不再使用该结构，再追加一个新的 `undo` 文件。例如，只应用了上述索引时，可新增 `0003_undo_updated_index.json`，内容为 `{"op":"undo","target":"0002_updated_index.json"}`。仅能逆序撤销。历史表和原有业务结构受保护。撤销新增列或新表时，同一事务验证该列没有非空值或该表没有行。有数据时请保留原结构并做兼容修复。
- 整库恢复会覆盖书签之后的写入。仅在紧急事故时考虑。先暂停写入、保留当前恢复点并独立保存后续新增记录，核对恢复目标和增量合并办法，取得明确授权后再执行。恢复后验证四科进度、账号和会话，再开放写入。工作流不会自动执行整库恢复。

## 查找恢复点

在 Cloudflare 的 Workers KV 中查看上述私有命名空间，按 Actions 摘要里的 UTC 时间定位 `before/` 下的记录，或从 `_szu_migrations.recovery_key` 查找。记录有效期 7 天。实际数据由 D1 的连续备份保留，超出账户保留期的书签将不可用。此方案未生成异地离线副本。

可在 D1 控制台选中 `szu-c-progress`，执行以下只读查询，核对最近一次成功迁移的提交号和恢复点位置。失败的事务不会留下成功记录，仍可按 UTC 时间在私有 KV 找到迁移前的恢复点。

```sql
SELECT seq, name, revision, applied_at, recovery_key
FROM _szu_migrations ORDER BY seq DESC LIMIT 5;
```

定位事故时先核对 `revision`，再检查待撤销步骤之后是否有用户写入。撤销表或列因保护检查而停止时，先在新版本中保留并兼容该字段。不要删除已有迁移文件或修改历史表来强行通过检查。

## 发布权限

专用 Worker `szu-sprint-migrations` 只绑定这个 D1 数据库 和保存恢复点的 KV。它校验 GitHub Actions 的短期 OIDC 身份、仓库编号、主分支推送、工作流路径、提交号和请求内容，拒绝任意 SQL。发布作业没有 D1 管理令牌。迁移服务与同步服务分别发布。

迁移服务代码位于 [.github/d1](../../.github/d1/)。若要更新服务本身，先审查并测试，再从该目录使用 Wrangler 部署。未跟踪的 `wrangler.jsonc` 需要将 `main` 设为 `index.mjs`，`DB` 绑定到原库，`RECOVERY` 绑定到原 KV。请勿将本机配置提交到仓库。
