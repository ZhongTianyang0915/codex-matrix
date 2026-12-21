# Codex Matrix

[〔→ English〕](#english) · [〔→ 简体中文〕](#简体中文) · [〔→ 繁體中文（臺灣）〕](#繁體中文)

## English

Turn your Windows 11 Codex window into a Matrix-style terminal with falling characters, a dark green palette and Fusion Pixel lettering. Click and type through the rain as usual. Choose rain alone or add a short intro you can skip with Esc.

This unofficial theme includes **Restore.cmd** to restore your saved appearance settings.

[〔↗ AI-assisted installation〕](AI-INSTALL.md)

![Optional opening sequence on a sample page](startup-preview.png)
![Digital rain over a sample input field](rain-preview.png)

Both previews use a demo page. Actual brightness and font rendering depend on the display and app version.

## Live controls

At **0% opacity**, the rain clears once and its drawing timer stops. Increasing opacity or resetting the controls resumes it unless the window is hidden, paused or using reduced motion. Other windows sharing these settings follow the change. This does not pause Codex tasks.

Press **Ctrl + Alt + M** to adjust density, speed and opacity. **Esc** closes the panel. Reset restores 100%, 100% and 26%. Pause applies to this window. Sliders sync between windows sharing the same local storage and persist there. Reduced motion takes priority.

In v1.2.0, choose **English**, **简体中文** or **繁體中文** (Taiwan) in the panel's **Language** menu. Changes apply immediately. The starting language follows the language reported by the Codex client and falls back to English. Your selection is stored locally apart from the rain settings and syncs across panels on the same origin. If local storage is unavailable, the selection applies only to the current session. Resetting the rain settings leaves the language selection in place. Some command-line and installer diagnostics may appear in their original languages.

## Install in one click

1. On Windows 11 x64, install the Microsoft Store build of Codex and start it once. Save work and quit it from the system tray.
2. Choose **Code → Download ZIP** on GitHub and extract the entire folder. Review the scripts before running them.
3. Double-click **Install.cmd** for rain only, or **Install-With-Intro.cmd** for rain with a brief opening animation. Press Esc to skip the intro. Reduced motion can suppress animation.
4. Use **Codex Matrix Rain** on the desktop for future launches. The official shortcut starts the app without the rain. If the app is already open, quit it fully and use the new shortcut again.

The first install needs internet access to download portable Node.js 24.24.0 and Python 3.13.12 from nodejs.org and python.org. Setup checks both ZIP files against pinned SHA-256 digests. It uses Windows PowerShell 5.1 with a process-only execution policy override. No global PATH or startup changes. Keep the extracted folder for Restore.cmd.

## What changes

| Item | Value |
| --- | --- |
| Background / text / accent | `#030603` / `#A9EBBA` / `#38D363` |
| UI, content and code | Fusion Pixel 12px Mono zh-Hant |
| Local scripts and runtimes | `%LOCALAPPDATA%\CodexMatrix` |
| Appearance snapshot | `%USERPROFILE%\.codex\matrix-original-appearance.json` or the configured CODEX_HOME |
| Font | Current user's Windows Fonts folder and HKCU font registration |

The launcher reapplies the theme to config.toml. It starts the Store app with a random loopback debugging port and uses the Chrome DevTools Protocol to draw a Canvas layer. It checks the port owner and tries to reconnect when the main view reloads. **Other programs on the same computer may access the running session through this port.** Use only on a trusted personal computer. Quit the app fully to close the port. The scripts do not patch app packages or upload your conversations.

## Restore and troubleshoot

- Quit Codex, double-click **Restore.cmd**, then start the official app. This restores the first saved appearance values and removes the managed shortcut. Font, runtime files and snapshot remain. If no longer needed, remove the dedicated CodexMatrix folder and uninstall the font in Windows Settings only if other apps do not need it.
- To turn off an enabled intro, delete `%LOCALAPPDATA%\CodexMatrix\intro.on`. The intro may finish before the window becomes visible.
- If rain disappears after an update or account switch, quit the app including the tray and launch the new shortcut again. Check startup conflicts and Windows animation preferences. If the app layout or package changes, the launcher may need an update.
- If downloads fail, check connectivity. Do not skip checksum verification. If a configuration edit fails, inspect the TOML syntax locally. Never post the complete configuration or login data.

## Source map

Setup installs dependencies and the shortcut. The launcher locates the Store app. The theme editor checks that unrelated settings stay intact. The session controller attaches the rain effect and can render demo previews. [〔↗ Setup〕](Setup.ps1) · [〔↗ Launcher〕](Start-CodexMatrix.ps1) · [〔↗ Theme editor〕](restore-theme.py) · [〔↗ Session controller〕](launch.mjs) · [〔↗ Rain effect〕](matrix-effect.js)

The bundled Fusion Pixel Font is the zh-Hant monospaced 12px face converted from WOFF2 to TTF. [〔↗ Fusion Pixel Font〕](https://github.com/TakWolf/fusion-pixel-font) · [〔↗ OFL〕](font/OFL.txt) · [〔↗ Upstream notices〕](font/LICENSES)

---

## 简体中文

让字符雨落在 Windows 11 版 Codex 的对话窗口里，搭配深绿配色和融合像素字体。动画不会挡住点击或输入。可以只开字符雨，也可以加一段按 Esc 即可跳过的开场动画。

这是非官方主题，附带 **Restore.cmd**，可恢复安装前保存的外观设置。上方两张图来自演示页面，实际亮度和字体效果取决于屏幕与应用版本。

[〔↗ AI 安装指南〕](AI-INSTALL.md#ai-安装指南)

### 实时控制

**不透明度调至 0%** 时，字符雨会清空画布并停止绘制计时。调高或重置即可恢复，隐藏、暂停或启用减少动态效果的窗口仍保持停止。共享设置的窗口同步生效，不影响 Codex 任务。

按 **Ctrl + Alt + M** 打开实时面板，调整密度、速度和不透明度。按 **Esc** 关闭。重置会恢复到 100%、100%、26%。滑块设置保存在本机，在共享同一存储的窗口间同步。暂停只影响当前窗口。系统的减少动态效果设置优先。

v1.2.0 起，可在面板的**语言**菜单中选择 **English**、**简体中文**或**繁體中文**（台湾），切换后立即生效。默认采用 Codex 客户端报告的语言，不支持时使用英文。语言偏好与字符雨设置分开保存在本机，并在同源面板之间同步。如果本机存储不可用，所选语言仅在当前会话中生效。重置字符雨设置会保留语言偏好。部分命令行和安装诊断信息可能仍以原语言显示。

### 一键安装

1. 使用 Windows 11 x64，安装微软商店版 Codex 并启动一次。保存工作，从系统托盘完全退出。
2. 在 GitHub 选择 **Code → Download ZIP**，完整解压。运行前请检查脚本。
3. 双击 **Install.cmd** 启用字符雨。喜欢开场动画可改用 **Install-With-Intro.cmd**。按 Esc 跳过开场，系统减少动态效果设置可能影响动画。
4. 以后从桌面 **Codex Matrix Rain** 启动。官方快捷方式不会加载字符雨。若 Codex 已在运行，请完全退出后再用新快捷方式启动。

首次安装需要联网，从 nodejs.org 和 python.org 下载便携版 Node.js 24.24.0 与 Python 3.13.12，并校验压缩包的 SHA-256。安装使用 Windows PowerShell 5.1，仅为当前进程临时调整脚本执行策略，不修改全局 PATH 或开机启动项。请保留解压目录以便还原。

### 安装内容和安全提示

- 背景、文字、强调色分别为 `#030603`、`#A9EBBA`、`#38D363`。界面、正文、代码使用 Fusion Pixel 12px Mono zh-Hant，字体安装到当前用户的 Windows 字体目录并在 HKCU 注册。
- 脚本和运行环境位于 `%LOCALAPPDATA%\CodexMatrix`。首次外观备份为 `%USERPROFILE%\.codex\matrix-original-appearance.json`，自定义 CODEX_HOME 时改用该目录。
- 启动器会重新应用 config.toml 中的配色，通过随机本机回环调试端口和 Chrome DevTools Protocol 加载 Canvas 动画，检查端口所属进程，并在主界面重新加载时尝试重连。**同一台电脑上的其他程序可能通过调试端口访问当前会话。** 请仅在可信的个人电脑上使用。完全退出应用后端口关闭。脚本不会修改官方安装包或上传聊天内容。

### 还原与排错

- 完全退出 Codex，双击 **Restore.cmd**，从官方入口重启。脚本会恢复首次备份的外观设置并移除本项目快捷方式。字体、运行环境和备份会保留。彻底移除时可删除专用的 CodexMatrix 目录，确认其他应用不需要该字体后再从 Windows 设置卸载字体。
- 删除 `%LOCALAPPDATA%\CodexMatrix\intro.on` 可关闭开场。窗口出现前动画可能已播放完毕。
- 切换账号或更新后字符雨消失时，检查系统托盘、开机启动项和系统动画设置，完全退出后用新快捷方式重启。应用结构变化可能需要更新启动器。
- 下载失败时检查网络，不要跳过校验。配置写入失败时请在本地检查 TOML 语法，切勿公开完整配置或登录信息。

### 源文件

安装程序配置依赖和快捷方式。启动器定位商店版应用。主题编辑器校验无关设置是否保留。会话控制器加载字符雨动画，也可生成演示预览。[〔↗ 安装程序〕](Setup.ps1) · [〔↗ 启动器〕](Start-CodexMatrix.ps1) · [〔↗ 主题编辑器〕](restore-theme.py) · [〔↗ 会话控制器〕](launch.mjs) · [〔↗ 字符雨动画〕](matrix-effect.js)

随附的融合像素字体为 zh-Hant 等宽 12px 字体，从 WOFF2 转为 TTF。[〔↗ 融合像素字体〕](https://github.com/TakWolf/fusion-pixel-font) · [〔↗ 字体许可〕](font/OFL.txt) · [〔↗ 上游许可〕](font/LICENSES)

---

## 繁體中文

讓 Windows 11 版 Codex 視窗呈現 Matrix 風格的終端機外觀，搭配落下的字元、深綠配色和 Fusion Pixel 字型。字元雨不會遮擋點按或輸入。可只開啟字元雨，或加上一段按 Esc 即可略過的開場動畫。

這是非官方主題，附有 **Restore.cmd**，可還原安裝前備份的外觀設定。上方兩張圖均來自示範頁面，實際亮度和字型呈現會因螢幕及應用程式版本而異。

[〔↗ AI 輔助安裝指南〕](AI-INSTALL.md#ai-輔助安裝指南)

### 即時控制

將**不透明度**調至 **0%** 時，字元雨會清除畫布一次，並停止繪製計時器。調高不透明度或重設即可恢復。視窗隱藏、已暫停或啟用減少動態效果時，仍會保持停止。共用設定的視窗會同步變動，Codex 的工作會繼續執行。

按 **Ctrl + Alt + M** 開啟面板，可調整密度、速度及不透明度。按 **Esc** 關閉面板。重設會將這三項依序恢復為 100%、100% 和 26%。暫停只影響目前的視窗。滑桿設定會儲存在本機，並在共用同一本機儲存空間的視窗之間同步。減少動態效果的設定優先。

從 v1.2.0 起，可在面板的**語言**選單選擇 **English**、**简体中文**或**繁體中文**（臺灣），切換後立即生效。預設採用 Codex 用戶端回報的語言，不支援時會使用英文。語言偏好與字元雨設定分開儲存在本機，並在同源面板間同步。若無法使用本機儲存空間，所選語言僅在目前的工作階段有效。重設字元雨設定會保留所選語言。部分命令列與安裝診斷訊息可能仍以原本的語言顯示。

### 安裝方式

1. 在 Windows 11 x64 安裝 Microsoft Store 版 Codex 並開啟一次。請儲存工作，再從通知區域完全結束 Codex。
2. 在 GitHub 選擇 **Code → Download ZIP**，將資料夾完整解壓縮。執行前請先檢查指令碼。
3. 若只要字元雨，請按兩下 **Install.cmd**。若要加入短暫的開場動畫，請改用 **Install-With-Intro.cmd**。按 Esc 可略過開場動畫，啟用減少動態效果時可能不會播放。
4. 之後請用桌面的 **Codex Matrix Rain** 捷徑啟動。官方捷徑會開啟原本的應用程式。若 Codex 已在執行，請先完全結束，再使用新捷徑。

首次安裝需要網路連線，會從 nodejs.org 和 python.org 下載免安裝版 Node.js 24.24.0 與 Python 3.13.12，並比對兩個 ZIP 檔的 SHA-256 雜湊值與預先指定的值。安裝程式使用 Windows PowerShell 5.1，只會暫時調整該處理程序的執行原則。全域 PATH 和開機啟動設定維持原樣。請保留解壓縮後的資料夾，以便執行 **Restore.cmd**。

### 安裝項目與安全性

| 項目 | 值 |
| --- | --- |
| 背景色、文字色、強調色 | `#030603`、`#A9EBBA`、`#38D363` |
| 介面、內容與程式碼 | Fusion Pixel 12px Mono zh-Hant |
| 本機指令碼與執行環境 | `%LOCALAPPDATA%\CodexMatrix` |
| 外觀備份 | `%USERPROFILE%\.codex\matrix-original-appearance.json`。若已設定 `CODEX_HOME`，則使用該資料夾。 |
| 字型 | 目前使用者的 Windows 字型資料夾，並在 HKCU 登錄 |

啟動器會重新套用 `config.toml` 的主題設定，透過隨機選用的本機回送偵錯連接埠及 Chrome DevTools Protocol，在 Microsoft Store 版 Codex 加入 Canvas 動畫圖層。啟動器會檢查連接埠所屬的處理程序，並在主畫面重新載入時嘗試重新連線。**同一部電腦上的其他程式可能透過這個連接埠存取目前的工作階段。** 請僅在可信任的個人電腦上使用。完全結束 Codex 即可關閉連接埠。指令碼不會修改官方應用程式套件，也不會上傳對話。

### 還原與疑難排解

- 完全結束 Codex，按兩下 **Restore.cmd**，再從官方捷徑啟動。這會還原首次備份的外觀設定，並移除本工具建立的捷徑。字型、執行環境及備份會保留。若不再需要，可移除 CodexMatrix 專用資料夾。確認其他應用程式無須使用該字型後，再從 Windows 設定解除安裝字型。
- 若要關閉已啟用的開場動畫，請刪除 `%LOCALAPPDATA%\CodexMatrix\intro.on`。開場動畫有時會在視窗出現前播完。
- 若更新或切換帳號後字元雨消失，請從通知區域完全結束應用程式，再使用新捷徑開啟。檢查開機啟動項目是否衝突，以及 Windows 動畫設定。若應用程式版面或套件有變更，可能需要更新啟動器。
- 下載失敗時請檢查網路連線，並保留雜湊值驗證步驟。若寫入設定失敗，請在本機檢查 TOML 語法。請勿公開完整設定或登入資料。

### 原始檔案

安裝程式會設定相依項目與捷徑。啟動器會尋找 Microsoft Store 版應用程式。主題編輯器會確認其他設定仍完整保留。工作階段控制器會載入字元雨動畫，也可以產生示範預覽。[〔↗ 安裝程式〕](Setup.ps1) · [〔↗ 啟動器〕](Start-CodexMatrix.ps1) · [〔↗ 主題編輯器〕](restore-theme.py) · [〔↗ 工作階段控制器〕](launch.mjs) · [〔↗ 字元雨動畫〕](matrix-effect.js)

隨附的 Fusion Pixel 字型為 zh-Hant 等寬 12px 字型，已從 WOFF2 轉成 TTF。[〔↗ Fusion Pixel 字型〕](https://github.com/TakWolf/fusion-pixel-font) · [〔↗ OFL 字型授權〕](font/OFL.txt) · [〔↗ 上游授權聲明〕](font/LICENSES)
