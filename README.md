<div align="center">
  <img src="frontend/dist/logo.svg" width="96" alt="NodeAuth Logo" />
  <h1>NodeAuth</h1>

English | [中文](README.CN.md)

**High-security, Lightweight 2FA/TOTP management tool supporting Cloudflare Serverless and Docker on-premise deployment.**

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat&logo=cloudflare)](https://workers.cloudflare.com/)
[![Docker](https://img.shields.io/badge/Docker-Supported-2496ED?logo=docker&logoColor=white)](https://hub.docker.com/r/nodeauth/nodeauth-worker)
[![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-181717?style=flat&logo=github)](https://github.com/nodeauth/nodeauth-worker/actions)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-red.svg)](https://www.gnu.org/licenses/agpl-3.0)

</div>

---

## 📖 Deployment

Deploy free on Cloudflare Workers in 3 minutes, or launch quickly with Docker on your own server or NAS.

- [Quick Deploy Wizard](https://tools.nodeauth.io/) *(Recommended — deploy free to Cloudflare step by step)*
- [Documentation Wiki](https://wiki.nodeauth.io) *(Manual Cloudflare Workers & Docker / NAS guides)*
- [Get NodeAuth Pro License](https://license.nextmatrix.app/?product=nodeauth) *(Optional — unlock sync with Mobile Apps & Browser Extensions)*
- [Paid Deployment Service ($9.99)](https://t.me/NodeAuthBot)

---

## 📖 Preview

- [Try Online](https://demo.nodeauth.io)

<img height="222" src="https://github.com/user-attachments/assets/20ca3791-841b-4a89-bfe4-ffacfcc7ee9a" />

<img height="222" src="https://github.com/user-attachments/assets/632f5711-d6af-4c34-812a-1728d701ce27" />

---

## 📱 Mobile Apps

> Pair via QR code to enable end-to-end encrypted sync (**NodeAuth Pro** required).

<table>
  <tr>
    <th align="left" width="210">Platform / Channel</th>
    <th align="left" width="210">Download</th>
    <th align="left">Details</th>
  </tr>
  <tr>
    <td><b>iOS / iPadOS</b></td>
    <td><a href="https://apps.apple.com/app/nodeauth/id6820337516"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/app-store.svg" width="18" height="18" align="absmiddle" alt="App Store" /></a>&nbsp; <a href="https://apps.apple.com/app/nodeauth/id6820337516" style="text-decoration: none;"><b>App Store</b></a></td>
    <td>Compatible with iPhone and iPad</td>
  </tr>
  <tr>
    <td><b>Android (Google Play)</b></td>
    <td><a href="https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/google-play.svg" width="18" height="18" align="absmiddle" alt="Google Play" /></a>&nbsp; <a href="https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth" style="text-decoration: none;"><b>Google Play</b></a></td>
    <td>Official release on Google Play Store</td>
  </tr>
  <tr>
    <td><b>Android (Direct APK)</b></td>
    <td><a href="https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/android.svg" width="18" height="18" align="absmiddle" alt="Android APK" /></a>&nbsp; <a href="https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk" style="text-decoration: none;"><b>NodeAuth.apk</b></a></td>
    <td>Official standalone APK for Android devices</td>
  </tr>
</table>

---

## 🧩 Browser Extensions

> Authorize pairing to enable end-to-end encrypted sync and autofill (**NodeAuth Pro** required).

<table>
  <tr>
    <th align="left" width="210">Browser</th>
    <th align="left" width="210">Install</th>
    <th align="left">Compatibility</th>
  </tr>
  <tr>
    <td><b>Chromium Browsers</b></td>
    <td><a href="https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/chrome.svg" width="18" height="18" align="absmiddle" alt="Chrome Web Store" /></a>&nbsp; <a href="https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd" style="text-decoration: none;"><b>Chrome Web Store</b></a></td>
    <td>Compatible with Google Chrome, Brave, Arc, Vivaldi, Opera, etc.</td>
  </tr>
  <tr>
    <td><b>Microsoft Edge</b></td>
    <td><a href="https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/edge.svg" width="18" height="18" align="absmiddle" alt="Edge Add-ons" /></a>&nbsp; <a href="https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd" style="text-decoration: none;"><b>Edge Add-ons</b></a></td>
    <td>Official Microsoft Edge Add-ons</td>
  </tr>
  <tr>
    <td><b>Mozilla Firefox</b></td>
    <td><a href="https://addons.mozilla.org/firefox/addon/nodeauth"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/firefox.svg" width="18" height="18" align="absmiddle" alt="Firefox Add-ons" /></a>&nbsp; <a href="https://addons.mozilla.org/firefox/addon/nodeauth" style="text-decoration: none;"><b>Firefox Add-ons</b></a></td>
    <td>Official Firefox Add-ons</td>
  </tr>
  <tr>
    <td><b>Apple Safari</b></td>
    <td><a href="https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg"><img src="https://raw.githubusercontent.com/nextmatrixllc/nodeauth/main/assets/icons/safari.svg" width="18" height="18" align="absmiddle" alt="Apple Safari" /></a>&nbsp; <a href="https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg" style="text-decoration: none;"><b>macOS (.dmg)</b></a></td>
    <td>Official Safari Web Extension for macOS (Standalone DMG)</td>
  </tr>
</table>

---

## 🛡 Security Auditing

[**View the Security Audit Report automatically generated by GitHub Actions**](https://github.com/nodeauth/nodeauth-worker/blob/security/README.md)

---

## Community
[Telegram Group](https://t.me/NodeauthGroup)

---

## 📄 License
This project is open-sourced under the [GNU AGPL v3](LICENSE) license. As a piece of software involving 2FA security and network services, we insist on maintaining the fairness of the open-source community: If you run a modified version of this project on a server and provide services to the public, you must open your source code to your users.
