---
title: Flex 布局里，长标题为什么挤走了按钮？
date: 2026-03-22
category: 前端开发
summary: 用一个导航栏的小例子，理解 min-width 和文本省略的关系。
cover: 4.webp
---
一个很常见的导航栏，左边是文件名，右边是下载按钮。短文件名一切正常，换上没有空格的长串英文，按钮就被挤到屏幕外面去了。

## 先看谁负责收缩

在横向 Flex 布局中，项目的最小宽度默认是 auto。在常见的非滚动布局下，它可能受内容的最小宽度限制。即便给项目设置了 flex-shrink，它仍然可能无法缩到你想要的大小。

我通常这样处理标题容器和它里面的文字。

```css
.toolbar { display: flex; gap: 12px; }
.title-wrap { flex: 1; min-width: 0; }
.title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.download { flex: none; }
```

这里假设 title 是一个块级元素。外层允许收缩，内层决定超出时如何显示。按钮保留自己的宽度。

## 再做一个小测试

把窗口收窄，分别试一下长网址、带空格的英文和中文标题。如果文件名本身是用户需要核对的重要信息，还要给出查看完整名称的方式，比如在文件详情里允许它换行。
