# Xiaoqing Zhao · 学术网站与设计作品集

这是可直接发布到 GitHub Pages 的静态网站。只需上传，不必安装工具、构建或配置令牌。

## 本地预览

解压本次下载的 `Xiaoqing-Zhao-GitHub-Pages-v2.zip`，用浏览器打开[首页](<./index.html>)。包内含 [硕士论文页](<./thesis.html>)、[设计作品集](<./portfolio.html>)、[学术简历](<./cv.html>)及其样式、脚本和 [assets/](<./assets/>)。首页位于解压后的顶层。作品集中的图可点开看大图；[精选作品集 PDF](<./assets/xiaoqing-zhao-design-portfolio-selected.pdf>)也可单独下载。

## 如果之前已经上线

**不必重建仓库或重新设置 Pages。** 打开原仓库，在 **Code → Add file → Upload files** 将新版文件和整个资源目录上传到原发布目录，保留层级，以新版覆盖同名文件。请整包更新，以免漏掉[作品集页](<./portfolio.html>)、[作品集样式](<./portfolio.css>)或图片。提交到原发布分支，等待 Pages 自动重新发布，网址不变。然后用无痕窗口打开已有网址，确认导航出现 **Design portfolio** 并打开任一个案例。

## 如果还没上线

1. 登录已验证邮箱的 GitHub 账号，在 [新建仓库](https://github.com/new) 创建名为 `academic-site` 的 **Public** 仓库，可勾选 **Add README** 初始化分支。默认网址是 `https://USERNAME.github.io/academic-site/`。如希望使用域名根目录，可以用小写的 `USERNAME.github.io` 作为仓库名；每个账号只有一个这样的个人站，请勿覆盖另一个正在使用的个人站。
2. 在仓库的 **Code → Add file → Upload files** 上传**解压后的文件与整个资源目录**，不要上传 ZIP 本身或外层文件夹；[首页](<./index.html>)要在仓库根目录。提交到默认分支（通常是 `main`）。若分支受保护，按仓库规则用 PR 合并。
3. 打开 **Settings → Pages → Build and deployment**，选择 **Deploy from a branch → `main` → `/(root)` → Save**。等待 GitHub 部署后，在 **Pages → Visit site** 获取实际网址。

官方文档：[网页上传文件](https://docs.github.com/zh/repositories/working-with-files/managing-files/adding-a-file-to-a-repository#adding-a-file-to-a-repository-on-github) · [Pages 发布源设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch)

## 公开范围

- GitHub Free 可以从公开仓库发布 Pages。访客能看网站和公开仓库的文件及提交历史，只上传确认适合公开的内容。
- 包含 [19 页论文节选](<./assets/zhao-masters-thesis-selected-pages.pdf>)和 [5 页精选设计作品集](<./assets/xiaoqing-zhao-design-portfolio-selected.pdf>)。原始 20 页作品集、含联系方式的画面、成绩单、原始简历、博士研究计划、论文签字页、访谈原文及原附件未随站点发布。ResearchGate 链接来自提供的材料；即使第三方平台需要验证，站内两份 PDF 也可访问。
- 对外入口为已核实的公开 [OSF 学术档案](https://osf.io/rnc5f/)，未公开原始简历邮箱。在默认 `*.github.io` 地址访问时，页脚自动显示 **Site on GitHub** 并指向站点仓库。站内资源采用相对路径，兼容个人主页和项目站。
