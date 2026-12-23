# 深大期末速通 · 四科自习室

[Cloudflare 统一首页](https://szu-sprint.pages.dev/) · [GitHub Pages 统一首页](https://tantaiwoo07.github.io/szu-c-sprint/)

两个入口共用账号和四科云存档。在新网址首次使用时，用已有账号登录。切换前等原页面显示「已同步」。浏览器里的访客记录、离线待上传内容和登录状态分别保存在各自的域名下。点课程卡片回到上一次练习，点课程左上角的「首页」返回总览。

| 课程 | 在线练习 | 复习资料 |
| --- | --- | --- |
| [C 语言](https://tantaiwoo07.github.io/szu-c-sprint/c/) | 程序设计、指针推演、浏览器编译和模考 | [考前速查](./cheatsheet.pdf) |
| [高数 A(1)](https://tantaiwoo07.github.io/szu-c-sprint/calc/) | 12 个专题、交互图解、24 道大题和模考 | [考前速查](./calc/cheatsheet.pdf) · [模拟卷](./calc/mock.pdf) |
| [线性代数](https://tantaiwoo07.github.io/szu-c-sprint/la/) | 13 个专题、矩阵推演、8 套共 165 道历年题和模考 | [考前速查](./la/cheatsheet.pdf) · [模拟卷](./la/mock.pdf) · [六题对练](./la/practice.pdf) |
| [大学英语 · 雅思](https://tantaiwoo07.github.io/szu-c-sprint/ielts/) | 听说读写、翻卡、316 条听写与 86 组辨析 | [单词表速通](./ielts/#vocab) · [关联记忆](./ielts/#vocab/links) · [Cloudflare 入口](https://szu-ielts-sprint.taiwoo-chen.workers.dev/#vocab) |

以上为个人复习资料。线代按卷整理题干和解析，公开版未附带原始扫描件。复习安排与模拟卷均为自测设计。

雅思词表按 Complete IELTS Bands 6.5–7.5 Student’s Book 的 Word lists 分单元整理，配有自编中文解释、英文例句、辨析练习及合成发音。未包含教材扫描件。公开版不提供本机 AI 批改。原雅思独立入口保留，登录相同账号可同步英语进度。语音许可见雅思「方法库」。

## 登录与换课

四个网址使用同一套账号。已有 C 语言账号可直接登录。点击左上角「换课」，在同一标签页内切换即可保持登录。每门课单独记录上次位置、答题、草稿和模考。访客模式保留本浏览器的独立记录，首次合并只处理当前一门课。请在公用电脑上退出账号。

- [登录统一首页](https://tantaiwoo07.github.io/szu-c-sprint/)，点击「登录同步」。首次使用点「注册账号」，使用本站独立用户名和至少 12 个字符的密码。在自己的电脑上可勾选合并访客进度。换电脑时用相同账号登录，点击课程卡片。首页显示账号进度，访客记录独立保留在当前浏览器。合并访客进度请在对应课程的「登录同步」页操作。
- 答题、模考、错题、草稿和测试输入会自动同步。离开前确认右上角显示「已同步」。公用电脑请退出账号，并注意合并过的访客记录仍会保留在本机。登录状态仅在当前标签页有效，最长 24 小时。
- 如果断网，已经打开的页面会暂存登录用户的改动，恢复联网后重试。两边同时改了同一道题时，在「学习进度」查看其他版本的草稿，最多保留 20 份。
- 登录密码用于在浏览器派生登录凭据和存档密钥。本站无法通过邮箱重置密码或找回已加密进度，请保存好独立密码。导出的 JSON 文件是明文，请自己保管。

## C 语言

面向学过 Python 或 C++ 的同学，围绕 C 语言程序设计基础课程练习整理。内容为个人复习材料，练习经过改写，模拟卷为原创，不代表正式考试范围或校方要求。

### 从哪里开始

- [先做 8 题摸底](https://tantaiwoo07.github.io/szu-c-sprint/c/)，再按错题选择讲义。时间紧可看 [两小时快练](https://tantaiwoo07.github.io/szu-c-sprint/#bridge)。
- 9 个专题共 36 道小测、9 道编程练习。另有 75 分钟模拟卷 4 题。共 68 组本地测试。
## 运行方式

前端由 GitHub Pages 从 main 分支根目录发布。克隆后可在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，再访问 http://127.0.0.1:8000/ 。分文件版需要 HTTP 服务。访客功能无需后端，登录同步只面向已配置的站点来源。

C 语言网页首次运行程序时从本站加载约 25.6 MB 编译器文件。Clang C11 和 WASI 程序都在浏览器 Worker 中运行。运行时无需把程序发往评测服务器。登录账号后，含代码和输入的进度会加密同步至 Cloudflare D1。每组测试运行上限 3 秒，输出上限 64 KiB。输出比对无法检查算法限制或内存释放，编译选项可能与学校平台不同。

## 目录

- 根目录为统一首页。C 语言位于 `c/`，旧书签由 `assets/legacy.js` 转到同一题目。首页通过 `assets/account.js` 并行读取四个独立存档，核对课程、账号和版本后在浏览器内解密。首页只读进度，课程内完成保存与冲突合并。
- `assets/overview.js` 统计已读专题、已答小测、编程通过、真题掌握等独立指标。英语练习包含听说读写 38 项，词条和辨析单独统计。各课程使用 `#continue` 从本地或云端有效存档定位到当前练习，首页无需在网址中写入账号或草稿。

- `calc/`、`la/` 为两个数学站点，`assets/math-rules.js` 校验两门课程的进度，`assets/math-sync.js` 合并学习记录。公式由 KaTeX 排版，许可见 `assets/katex.min.js` 文件头。
- `assets/courses.js` 负责课程切换。`/v1/` 保留原 C 存档接口，`/v1/calc/` 与 `/v1/la/` 通过已登录账号和课程名分别访问 `math_progress`。三科加密时使用不同的附加认证数据。

- `assets/course.js` 课程数据及插图
- `assets/app.js` 学习界面、答题、判题、进度与模考
- `assets/trace.js` 指针、矩阵、递归的交互演示
- [编译器及运行时的第三方许可](assets/compiler/LICENSES.txt) · [CodeMirror 许可](assets/editor/LICENSE.txt)

## 自动发布

把网站改动推送或合并到 `main` 即可。GitHub Pages 从仓库根目录发布，[Publish Cloudflare Pages](https://github.com/TanTaiwoo07/szu-c-sprint/actions/workflows/cloudflare-pages.yml) 同时构建并部署到 [szu-sprint.pages.dev](https://szu-sprint.pages.dev/)。两个入口各自发布，完成时间可能相差几分钟。

- 工作流串行部署，发布前核对最新提交。发布后比对[线上版本号](https://szu-sprint.pages.dev/build-id.txt)、首页、四门课程和账号脚本，并检查四个进度接口能否正确识别未登录请求。失败时打开上面的 Actions 记录查看具体步骤，可在 `main` 上用 **Run workflow** 重试。
- Cloudflare 构建运行 `python cloudflare/build.py`，只打包 Git 跟踪的前端资源和同域网关。新增课程目录或根目录文件时应同步更新该脚本的文件列表。
- 发布凭据保存在仓库的 Actions Secrets 里。`CLOUDFLARE_API_TOKEN` 只需目标账号的 Cloudflare Pages 编辑权限，`CLOUDFLARE_ACCOUNT_ID` 指定目标账号。更换令牌时更新对应的 Secret 即可。请勿把令牌写到源码或工作流中。

### 同步后端发布

[Sync Worker and D1](https://github.com/TanTaiwoo07/szu-c-sprint/actions/workflows/cloudflare-sync.yml) 根据推送到 `main` 的文件决定执行哪些步骤。

| 改动 | 生产数据库 | 同步 Worker |
| --- | --- | --- |
| 首页、课程、网关、文档 | 跳过 | 跳过 |
| 仅改 `worker/worker.mjs` | 只读核对版本 | 核对通过后发布 |
| 仅改 `worker/migrations/*.json` | 只迁移未执行的变更 | 跳过 |
| 同时修改代码和迁移 | 先备份、迁移和校验 | 成功后再发布 |

`worker/schema.sql` 是已有四张业务表的基线，单独改动只会触发离线检查。要升级数据库请追加带编号的迁移文件。详见[迁移、备份与回滚说明](worker/migrations/README.md)。

1. 在独立的测试任务里运行 `node .github/scripts/worker-test.mjs worker`（Node 24）。内存数据库模拟已有账号、会话、四门课的存档和版本冲突。
2. 发布前比对主分支上的后端文件内容。读取当前承接全部流量的 Worker 版本，核对数据库标识的指纹、站点来源和限流配置。上传候选版本后再次检查绑定，确认无变化再切换流量。
3. 检查健康接口、四科读取接口和站点来源。检查使用未签发的会话，预期返回 `401`。如果切换后检查反复失败，且线上仍是本次发布，工作流会尝试切回上一版本。可在运行摘要查看版本号。

后端使用独立的仓库密钥 `CLOUDFLARE_WORKERS_API_TOKEN`，范围为 `szu-c-sprint-sync` 这一个 Worker 的 **Individual Workers Editor**，与前端共用 `CLOUDFLARE_ACCOUNT_ID`。部署令牌没有直接管理 D1 的权限，发布的代码可以通过 `DB` 绑定读写数据。合并到主分支前，请审查对后端和发布脚本的修改。

## 云同步服务

- Cloudflare Pages 的 [C 语言](https://szu-sprint.pages.dev/c/)、[高数](https://szu-sprint.pages.dev/calc/)、[线代](https://szu-sprint.pages.dev/la/) 和 [大学英语](https://szu-sprint.pages.dev/ielts/) 各自从同一域名加载资源。`/v1/*` 由 Pages Functions 通过服务绑定交给现有同步 Worker。数据库和账号无需复制。
- 自行部署时，请先将 `worker/wrangler.example.jsonc` 中的 `PAGES_SITE` 与 `cloudflare/wrangler.toml` 中的 `PUBLIC_ORIGIN` 设为同一个生产域名，并调整 Pages 项目名和服务绑定。同步 Worker 只需部署一份。
- `assets/cloud.js` 管理登录、加密缓存、自动同步和重试。`assets/vault.js` 使用浏览器 Web Crypto。`assets/merge.js` 对上次同步版本、本地更改和远端更新进行合并。
- `worker/worker.mjs` 是 Cloudflare Worker 源码。D1 存放账号标识、验证值、会话摘要和带版本号的密文。写入以版本号为条件，冲突时客户端合并后重试。加密后的存档编码上限为 1,500,000 字节。
- 自行部署时，用自己的 D1 初始化 `worker/schema.sql`，参考 `worker/wrangler.example.jsonc` 填写 D1 ID、独立 Worker 名称和允许的站点来源。同步修改前端接口地址及 `index.html` 中的连接来源限制。不要提交任何私密配置或存档。
