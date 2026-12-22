# 我的个人博客

这是一个用 Next.js、React 和 TypeScript 构建的中文个人站。默认打开博客列表，个人首页位于 `/home/`。点击猫咪标志也能回到个人首页。

## 先看效果

将单独提供的 `blog.html` 下载到电脑，用 Chrome、Edge 或 Safari 打开。它包含六篇示例文章、插画和交互逻辑。手机文件管理器的快速预览可能禁用脚本，请使用浏览器。离线版是生成时的快照，修改源码后需重新生成。

## 换成你的信息

1. 解压源码包，用 VS Code 打开含有 `package.json` 的目录。
2. 打开 `profile.json`，修改 `site`（站名）、`name`（姓名或昵称）、`tagline`（博客副标题）和 `role`（身份）。
3. 将 `bio`、`now`、`skills`、`experience` 和 `projects` 替换为自己的简介、近况、技能、经历和项目。示例人物和简历为虚构内容。没有经历或项目时可以将对应数组改为 `[]`。
4. 可填写公开联系邮箱与完整 GitHub 主页链接。留空就不展示。请勿在配置文件或文章里写入密码、令牌或私人联系方式。保留英文双引号和逗号。
5. 如要换插画，替换 `public/cat.svg` 和 `public/coffee.webp`。关于页使用 `public/4.webp`。

## 写第一篇文章

在 `posts` 文件夹中新建 `hello-world.md`。文件名只用小写英文字母、数字和连字符，它也会成为文章网址的一部分。将下面内容复制进去，保存为 UTF-8。

```markdown
---
title: 我的第一篇文章
date: 2026-06-01
category: 生活随笔
summary: 今天把自己的博客搭好了。
cover: 2.webp
---

这是第一段正文。

## 一个小标题

这里可以写 **加粗的文字**，也可以写列表。
```

- 每篇文章只填一个分类。新分类会自动加入筛选栏。使用「生活随笔」分类会同时显示在随笔页。
- 封面可选 `0.webp` 到 `5.webp`。也可以把横向图片放进 `public`，在 cover 一行写文件名。离线版支持 PNG、JPEG、WebP、GIF 和 SVG 封面，正文中另行插入的图片或外部资源需要单独处理。
- 发布前删除或移走不想保留的示例文章。所有放在 posts 中的 Markdown 文件都会公开，日期不会控制定时发布。只使用可信文章，渲染器支持原始 HTML。
- 搜索支持正文、标题和分类。按 Ctrl + K 或 ⌘ + K 打开搜索，按 Esc 关闭。简历页的打印按钮可用于另存 PDF。

## 在电脑上运行

安装 [Node.js 24 LTS](https://nodejs.org/)，重新打开 VS Code，从菜单打开终端，确认当前目录内有 package.json。第一次运行时输入以下两行。

```sh
npm ci
npm run dev
```

浏览器打开 [本地博客](http://localhost:3000/blog/)。编辑文章后刷新页面，新增文件后如未出现可重启开发服务。按 Ctrl + C 停止服务。

- 执行 `npm run offline` 在项目目录生成新版 `blog.html`，可单独复制到其他电脑。
- 执行 `npm run build` 在 `out` 目录生成正式网站。执行 `npm start` 在本地检查。正式版需要 HTTP 服务，不能直接双击 out 中的页面。

## GitHub Pages 自动部署



1. 修改 profile.json 和 posts/ 中的示例内容。只将 源码文件夹内部的文件提交到仓库根目录，必须包含隐藏的 .github/workflows/pages.yml。建议用 GitHub Desktop 或 Git，网页拖放可能漏掉隐藏文件。
2. 在 GitHub 创建一个空的公开仓库，不勾选初始化 README。在 源码目录内打开终端，按顺序执行以下命令。将地址中的 USER 和 REPO 改成你的 GitHub 用户名与仓库名。

```sh
git init -b main
git add .
git commit -m "Publish personal blog"
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
```

3. 在仓库 Settings → Pages 将 Source 设为 GitHub Actions。若首次推送时还没启用 Pages，在 Actions → Publish blog → Run workflow 中选择 main 并运行。成功后可从部署记录打开网址。
4. 每次更新 main 分支都会自动构建发布。工作流会读取实际 Pages 路径，不需要手填仓库名。请勿同时提交单文件版 index.html。

