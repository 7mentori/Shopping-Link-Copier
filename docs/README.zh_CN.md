<p align="center">
  <a href="../README.md">English</a> · <a href="../README.zh-TW.md">繁體中文</a> · <strong>简体中文</strong> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="72" alt="Shopping Link Copier 图标">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  一键复制台湾 10 个购物网站的商品名称和干净链接，粘贴到聊天、购物清单或比价笔记中。
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="最新正式版"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="含预发布版的最新版本"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="许可 MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>预发布版 v1.0.1 · 扩展程序 ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>正式版 v1.0.0 · 源码 ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">版本说明 · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">所有版本</a>
</p>

![特力屋商品页的悬浮复制按钮和简体中文复制成功提示](screenshots/chrome-copy-zh-cn.png)

*Chrome 实拍 · 在特力屋把复制按钮拖到商品标题旁，点击后右下角会显示成功提示。 本页截图来自预发布版。*

[安装](#安装) · [复制](#复制) · [设置](#设置) · [网站](#网站) · [常见问题](#常见问题) · [开发](#开发) · [更新日志](#更新日志)

## 安装

适用于 Windows、macOS 和 Linux 上的桌面版 Chrome 102 及以上版本。不同处理器架构共用同一份 ZIP，无需编译或注册账号。

1. 选择一个 ZIP，解压到固定位置。正式版请进入 `Shopping-Link-Copier` 子文件夹。预发布版的 `manifest.json` 位于解压后的第一层。
2. 在 Chrome 中打开 `chrome://extensions`，开启**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择直接包含 `manifest.json` 的文件夹。刷新已打开的商品页。

> 升级时，在原文件夹中更新扩展程序文件，再到 Chrome 点击“重新加载”。为保留设置，请勿先卸载扩展程序。

## 复制

打开单个商品的详情页，点击右侧的**悬浮按钮**或 Chrome 工具栏中的**扩展程序图标**，然后粘贴到笔记或消息中。可以从扩展程序菜单固定图标。

### 粘贴效果

上图商品的链接已去掉 `?utm_source=readme`，并保留商品编号 `014384440`。

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

拖动按钮即可更改位置，松开后自动保存。下图把按钮移到了商品标题旁。

![移动后的复制按钮位于商品标题和心形图标之间](screenshots/chrome-drag.png)

## 设置

从 Chrome 扩展程序菜单打开本扩展程序的**选项**。更改会自动保存。

| 设置 | 默认值 | 用途 |
| --- | --- | --- |
| 悬浮按钮 | 开启 | 隐藏按钮或重置位置。隐藏后仍可从工具栏复制。 |
| 商店名称 | 开启 | 在商品名前添加带方括号的商店名称。 |
| 网址后的空行 | 开启 | 在网址后添加两个换行符，方便连续粘贴。 |
| 成功提示 | 2 秒 | 关闭提示或选择 1、2、3、5 秒。 |
| 支持的网站 | 全部开启 | 逐站开关。停用网站后，两种复制方式都不可用。 |

<details>
<summary>查看完整设置界面</summary>

![简体中文设置页，包含复制格式预览与十个网站的独立开关](screenshots/chrome-settings-zh-cn.png)

</details>

## 网站

PChome 24h 购物 · momo 购物网 · 虾皮购物 · Yahoo 购物中心 · 博客来<br>
诚品在线 · 东森购物 · Coupang 酷澎 · 特力屋 · 露天拍卖

界面跟随 Chrome 的语言，支持简体中文、繁体中文、英语、日语、韩语、法语和西班牙语，其他语言默认显示英语。复制时保留商品原名。

## 常见问题

### 为什么看不到按钮或复制的标题有误？

搜索和分类页不适用。如果看不到按钮，请确认网站和悬浮按钮已启用，并等待商品页加载完成。网站改版、登录或验证页面可能影响识别。分享特定规格前，请打开清理后的链接确认颜色或尺寸。

### 能只复制商品名称和网址吗？

关闭商店名称即可。商品名称和网址仍会分成两行。如果希望下一个商品紧接在网址下方，也可以关闭空行选项。

### 如何处理跟踪参数和商品编号？

扩展程序会移除常见的跟踪参数。预发布版会将虾皮商品链接整理为 `/product/{shopId}/{itemId}`，并检查 Yahoo 的 `gdsale.asp` 网址是否有有效的 `gdid`。如果页面指定的规范网址指向其他商品，则使用当前商品的网址。

### 隐私与使用限制

扩展程序在浏览器内解析商品信息，设置保存在本机，不会将商品数据发送到外部服务。只请求写入剪贴板的权限。

## 开发

工具栏会调用 `background/` 中的服务工作线程。两个按钮均通过 `content/` 复制。`core/` 识别页面，并结合 `parsers/` 中各网站的解析模块验证标题和网址。`options/` 通过 `chrome.storage.local` 保存设置。

测试环境使用 Node.js 24。 源码可以直接加载，无需构建。请在项目根目录用 Node.js 执行以下命令。自动化测试使用模拟页面和 Chrome API，实际网站检查请参阅[测试计划](../TEST_PLAN.md)。

```bash
node --test tests/test-*.js
```

## 更新日志

**[v1.0.1 · 预发布版](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
加强商品链接验证，改善虾皮和 Yahoo 识别，界面扩展到七种语言。升级时保留已关闭的复制选项。

**[v1.0.0 · 正式版](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
首版支持十个购物网站、两种复制方式以及繁体中文和英语界面。

[完整更新日志](../CHANGELOG.md) · [所有版本](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

作者 · [7mentori](https://github.com/7mentori)　/　许可 · [MIT](../LICENSE)
