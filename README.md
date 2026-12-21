# 深大 C 语言期末速通

[打开复习网站](https://tantaiwoo07.github.io/szu-c-sprint/) · [三页 PDF 速查表](./cheatsheet.pdf)

面向学过 Python 或 C++ 的同学，围绕 C 语言程序设计基础课程练习整理。内容为个人复习材料，练习经过改写，模拟卷为原创，不代表正式考试范围或校方要求。

## 从哪里开始

- [先做 8 题摸底](https://tantaiwoo07.github.io/szu-c-sprint/)，再按错题选择讲义。时间紧可看 [两小时快练](https://tantaiwoo07.github.io/szu-c-sprint/#bridge)。
- 9 个专题共 36 道小测、9 道编程练习。另有 75 分钟模拟卷 4 题。共 68 组本地测试。
- 右上角的「学习进度」可以继续学习、导出和导入 JSON。自动保存依赖当前浏览器的本地存储。换电脑、转移离线版记录或清除浏览器数据前请先备份。备份包含代码草稿与测试输入，请勿提交到公开仓库。没有账号或云同步。

## 运行方式

纯静态网站，GitHub Pages 从 main 分支的根目录发布。克隆后可在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，再访问 http://127.0.0.1:8000/ 。分文件版需要 HTTP 服务。

网页首次运行程序时从本站加载约 25.6 MB 编译器文件。Clang C11 和 WASI 程序都在浏览器 Worker 中运行。源代码、输入和进度均留在浏览器。每组测试运行上限 3 秒，输出上限 64 KiB。输出比对无法检查算法限制或内存释放，编译选项可能与学校平台不同。

## 目录

- `assets/course.js` 课程数据及插图
- `assets/app.js` 学习界面、答题、判题、进度与模考
- `assets/trace.js` 指针、矩阵、递归的交互演示
- [编译器及运行时的第三方许可](assets/compiler/LICENSES.txt) · [CodeMirror 许可](assets/editor/LICENSE.txt)
