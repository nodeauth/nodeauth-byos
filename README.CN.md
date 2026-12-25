<div align="center">
  <img src="frontend/dist/logo.svg" width="96" alt="NodeAuth Logo" />
  <h1>NodeAuth</h1>


中文 | [English](README.md)

支持 Cloudflare Serverless 与 Docker 私有化部署的高安全、轻量级二步验证 (2FA/TOTP) 管理工具。

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat&logo=cloudflare)](https://workers.cloudflare.com/)
[![Docker](https://img.shields.io/badge/Docker-Supported-2496ED?logo=docker&logoColor=white)](https://hub.docker.com/r/nodeauth/nodeauth-worker)
[![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-181717?style=flat&logo=github)](https://github.com/nodeauth/nodeauth-worker/actions)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-red.svg)](https://www.gnu.org/licenses/agpl-3.0)

</div>


---

## 📖 项目部署

支持 3 分钟免费部署至 Cloudflare Workers，或通过 Docker 快速部署到自有服务器 / NAS。

- [快速部署向导](https://tools.nodeauth.io/cn/)（推荐，免费部署到 Cloudflare，全程分步引导）
- [部署文档](https://wiki.nodeauth.io/cn/)（Cloudflare Workers 手动部署与 Docker / NAS 指南）
- [获取 NodeAuth Pro 授权码](https://license.nextmatrix.app/?product=nodeauth)（可选，用于解锁移动端 App 与浏览器扩展数据同步）
- [付费代部署 ($9.99)](https://t.me/NodeAuthBot)

---

## 📖 项目展示

- [在线演示](https://demo.nodeauth.io)

<img height="222" src="https://github.com/user-attachments/assets/20ca3791-841b-4a89-bfe4-ffacfcc7ee9a" />

<img height="222" src="https://github.com/user-attachments/assets/632f5711-d6af-4c34-812a-1728d701ce27" />

---

## 📱 移动端 App

> 扫码配对后开启端到端加密数据同步（需激活 **NodeAuth Pro**）。

<table>
  <tr>
    <th align="left" width="210">平台 / 渠道</th>
    <th align="left" width="210">下载安装</th>
    <th align="left">详细说明</th>
  </tr>
  <tr>
    <td><b>iOS / iPadOS</b></td>
    <td><a href="https://apps.apple.com/cn/app/nodeauth/id6820337516"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/app-store.svg" width="18" height="18" align="absmiddle" alt="App Store" /></a>&nbsp; <a href="https://apps.apple.com/cn/app/nodeauth/id6820337516" style="text-decoration: none;"><b>App Store</b></a></td>
    <td>适配 iPhone 与 iPad</td>
  </tr>
  <tr>
    <td><b>Android (Google Play)</b></td>
    <td><a href="https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/google-play.svg" width="18" height="18" align="absmiddle" alt="Google Play" /></a>&nbsp; <a href="https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth" style="text-decoration: none;"><b>Google Play</b></a></td>
    <td>Google Play 官方商店发布</td>
  </tr>
  <tr>
    <td><b>Android (Direct APK)</b></td>
    <td><a href="https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/android.svg" width="18" height="18" align="absmiddle" alt="Android APK" /></a>&nbsp; <a href="https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk" style="text-decoration: none;"><b>NodeAuth.apk</b></a></td>
    <td>适用于 Android 设备的官方独立安装包</td>
  </tr>
</table>

---

## 🧩 浏览器扩展

> 授权配对后开启端到端加密数据同步与自动填充（需激活 **NodeAuth Pro**）。

<table>
  <tr>
    <th align="left" width="210">浏览器</th>
    <th align="left" width="210">安装扩展</th>
    <th align="left">兼容说明</th>
  </tr>
  <tr>
    <td><b>Chromium 浏览器</b></td>
    <td><a href="https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/chrome.svg" width="18" height="18" align="absmiddle" alt="Chrome Web Store" /></a>&nbsp; <a href="https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd" style="text-decoration: none;"><b>Chrome Web Store</b></a></td>
    <td>兼容 Google Chrome、Brave、Arc、Vivaldi、Opera 等</td>
  </tr>
  <tr>
    <td><b>Microsoft Edge</b></td>
    <td><a href="https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/edge.svg" width="18" height="18" align="absmiddle" alt="Edge Add-ons" /></a>&nbsp; <a href="https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd" style="text-decoration: none;"><b>Edge Add-ons</b></a></td>
    <td>微软 Edge 官方扩展商店</td>
  </tr>
  <tr>
    <td><b>Mozilla Firefox</b></td>
    <td><a href="https://addons.mozilla.org/zh-CN/firefox/addon/nodeauth"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/firefox.svg" width="18" height="18" align="absmiddle" alt="Firefox Add-ons" /></a>&nbsp; <a href="https://addons.mozilla.org/zh-CN/firefox/addon/nodeauth" style="text-decoration: none;"><b>Firefox Add-ons</b></a></td>
    <td>火狐 Firefox 官方附加组件</td>
  </tr>
  <tr>
    <td><b>Apple Safari</b></td>
    <td><a href="https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/safari.svg" width="18" height="18" align="absmiddle" alt="Apple Safari" /></a>&nbsp; <a href="https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg" style="text-decoration: none;"><b>macOS (.dmg)</b></a></td>
    <td>适用于 macOS 的官方 Safari 浏览器扩展（独立 DMG 安装包）</td>
  </tr>
</table>

---

## 🛡 深度安全审计 (Security Auditing)

[**点击查看由 GitHub Actions 自动生成的安全审计报告**](https://github.com/nodeauth/nodeauth-worker/blob/security/README.md)

---

## 项目交流
[Telegram 群组](https://t.me/NodeauthGroup)

---

## 📄 开源协议
本项目基于 [GNU AGPL v3](LICENSE) 协议开源。作为一款涉及 2FA 安全与网络服务的软件，我们坚持维护开源社区的公平性：如果您在服务器上运行本项目的修改版本并向公众提供服务，您必须向用户开放您的源代码。

