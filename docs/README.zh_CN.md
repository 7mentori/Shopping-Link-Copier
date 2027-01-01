<h1 align="center"><img src="../icons/icon48.png" width="34" alt=""> Shopping Link Copier · 购物链接复制器</h1>

[繁體中文](../README.md) · [English](README.en.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

点击一次就能复制商品名称和清理后的链接，方便粘贴到笔记或聊天中。支持台湾的 10 个购物网站。

**[下载预发布版 · v1.0.1 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip)**　·　[最新正式版](https://github.com/7mentori/Shopping-Link-Copier/releases/latest)　·　[更新日志](../CHANGELOG.md)　·　[MIT](../LICENSE)

![特力屋商品页右侧的悬浮复制按钮和简体中文复制成功提示](images/zh_CN/copy.png)

### 粘贴效果

上图商品的链接已去掉 `?utm_source=readme`，并保留商品编号 `014384440`。

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

## 安装到 Chrome 102+

1. 下载上方的预发布版 ZIP，解压到准备长期保留的文件夹。
2. 在 Chrome 中打开 `chrome://extensions`，开启**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择直接包含 `manifest.json` 的文件夹。刷新已打开的商品页。

## 复制和移动按钮

打开单个商品的详情页，点击右侧的**悬浮按钮**或 Chrome 工具栏中的**扩展程序图标**，然后粘贴到笔记或消息中。可以从扩展程序菜单固定图标。

拖动按钮即可更改位置，松开后自动保存。下图把按钮移到了商品标题旁。

![移动后的复制按钮位于商品标题和心形图标之间](images/zh_TW/position.png)

## 自定义复制格式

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

![简体中文设置页，包含复制格式预览与十个网站的独立开关](images/zh_CN/settings.png)

</details>

## 支持的网站

PChome 24h 购物 · momo 购物网 · 虾皮购物 · Yahoo 购物中心 · 博客来<br>
诚品在线 · 东森购物 · Coupang 酷澎 · 特力屋 · 露天拍卖

界面跟随 Chrome 的语言，支持简体中文、繁体中文、英语、日语、韩语、法语和西班牙语，其他语言默认显示英语。复制时保留商品原名。

## 隐私与使用限制

扩展程序在浏览器内解析商品信息，设置保存在本机，不会将商品数据发送到外部服务。只请求写入剪贴板的权限。

搜索和分类页不适用。如果看不到按钮，请确认网站和悬浮按钮已启用，并等待商品页加载完成。网站改版、登录或验证页面可能影响识别。分享特定规格前，请打开清理后的链接确认颜色或尺寸。

## 开发与测试

源码可以直接加载，无需构建。请在项目根目录用 Node.js 执行以下命令。自动化测试使用模拟页面和 Chrome API，实际网站检查请参阅[测试计划](../TEST_PLAN.md)。

```bash
node --test tests/test-*.js
```
