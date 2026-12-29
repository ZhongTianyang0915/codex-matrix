# Codex Matrix

[〔→ English〕](#english) · [〔→ 简体中文〕](#简体中文)

## English

Turn your Windows 11 Codex window into a Matrix-style terminal with falling characters, a dark green palette and Fusion Pixel lettering. Click and type through the rain as usual. Choose rain alone or add a short intro you can skip with Esc.

This unofficial theme includes **Restore.cmd** to restore your saved appearance settings.

[〔↗ AI-assisted installation〕](AI-INSTALL.md)

![Optional opening sequence on a sample page](startup-preview.png)
![Digital rain over a sample input field](rain-preview.png)

Both previews use a demo page. Actual brightness and font rendering depend on the display and app version.

### Scroll protection in every window

Matrix now includes the same reading-position guard as [〔↗ Codex Columns〕](https://github.com/ZhongTianyang0915/codex-columns). After closing a file or browser preview it tries to keep you at the latest reply or return you to the earlier paragraph you were reading. Wheel, touch and navigation keys take priority. This works independently of the rain animation. To run without either feature, quit completely and use the official shortcut.

On narrow panes, the composer and conversation can return at different times. The guard waits for their matching IDs and tries to recover the same paragraph when a long reply is rebuilt. Scroll manually to cancel recovery. If a desktop update relaunches Codex without Matrix, save your drafts, quit Codex completely and reopen it with Matrix.

Positions stay in memory for each window. This unofficial workaround depends on the desktop layout. Replaced conversations and unloaded turns can prevent exact restoration. Run `node test-scroll.mjs` with Edge installed to exercise the simulated layout changes.

## Live controls

**Choose your characters.** Press **Ctrl + Alt + M**. The default set contains 90 characters, mostly half-width katakana, with numbers, punctuation and A–F. Use **Simplified** and **Traditional** independently to mix in up to 88 Chinese characters. These switches do not change the interface language.

To replace the default set, enter up to 128 distinct characters and select **Apply** or press **Enter**. For example, try `星河雲海月光0123`. Leave both switches off to use only your own characters. To return to the original set without changing the sliders, clear the field, apply it and turn both switches off. Spaces and duplicates are ignored. The list is stored locally and shared between windows on the same origin. Keep private text out of it.

![Character options in the rain control panel](glyph-preview.png)

Each stream lights up fixed positions in sequence. Three sizes and speeds give the rain depth, with a softer center for reading. Narrow windows leave extra space between streams when the set includes wide characters.

At **0% opacity**, the rain clears once and its drawing timer stops. Increasing opacity or resetting the controls resumes it unless the window is hidden, paused or using reduced motion. Other windows sharing these settings follow the change. This does not pause Codex tasks.

Press **Ctrl + Alt + M** and adjust **Rain size** from 50% to 200% in 5% steps. You can also focus the slider and use the arrow keys. At 100%, the three layers use 12, 14 and 16 CSS pixels. Glyph spacing and the leading glow scale with the letters. A larger size can leave room for fewer streams at high density. The slider leaves the chat text, page zoom and falling speed alone.

Page zoom still scales the whole window. For example, 140% page zoom with 70% rain size gives about the same character height as 100% zoom with 100% rain size. **Esc** closes the panel. Reset restores density, rain size and speed to 100% and opacity to 26%. Pause applies to this window. Sliders sync between windows sharing the same local storage and persist there. Reduced motion takes priority.

Choose **English**, **简体中文** or **繁體中文** (Traditional Chinese for Taiwan) in the panel's **Language** menu. Changes apply immediately. The starting language follows the Codex client and falls back to English. Your selection is stored separately and syncs across panels on the same origin. If local storage is unavailable, the selection applies only to the current session. **Reset** restores the default characters and sliders while keeping your language. Some command-line and installer diagnostics may appear in their original languages.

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

- `guard-session.mjs` connects to eligible Codex windows. `scroll-guard.js` tracks reading position. `test-session.mjs` and `test-scroll.mjs` check the launcher and scrolling behavior.

Setup installs dependencies and the shortcut. The launcher locates the Store app. The theme editor checks that unrelated settings stay intact. The session controller attaches the rain effect and can render demo previews. [〔↗ Setup〕](Setup.ps1) · [〔↗ Launcher〕](Start-CodexMatrix.ps1) · [〔↗ Theme editor〕](restore-theme.py) · [〔↗ Session controller〕](launch.mjs) · [〔↗ Rain effect〕](matrix-effect.js)

The bundled Fusion Pixel Font is the zh-Hant monospaced 12px face converted from WOFF2 to TTF. [〔↗ Fusion Pixel Font〕](https://github.com/TakWolf/fusion-pixel-font) · [〔↗ OFL〕](font/OFL.txt) · [〔↗ Upstream notices〕](font/LICENSES)

---

## 简体中文

### 每个窗口独立保护阅读位置

Matrix 现在内置与 [〔↗ Codex Columns〕](https://github.com/ZhongTianyang0915/codex-columns) 相同的滚动位置保护。关闭文件或网页预览后，尽量保留最新回复或回到原先阅读的段落。滚轮、触摸和翻页键优先。暂停字符雨时保护仍然有效。如需同时关闭两项功能，请完全退出并从官方入口启动。

在窄栏中，输入框和对话内容可能分批载入。保护程序会等待会话和消息标识匹配，并在长回复重新排版时尝试找回原段落。手动滚动可立即取消恢复。 如果桌面端更新后重新启动时未加载 Matrix，请保存草稿，完全退出 Codex，再通过 Matrix 启动。

每个窗口的阅读位置仅保留在内存中。此功能依赖桌面版的界面结构，会话被替换或旧消息尚未加载时可能无法准确恢复。安装 Edge 后，运行 `node test-scroll.mjs` 可测试模拟的布局变化。

让字符雨落在 Windows 11 版 Codex 的对话窗口里，搭配深绿配色和融合像素字体。动画不会挡住点击或输入。可以只开字符雨，也可以加一段按 Esc 即可跳过的开场动画。

这是非官方主题，附带 **Restore.cmd**，可恢复安装前保存的外观设置。上方两张图来自演示页面，实际亮度和字体效果取决于屏幕与应用版本。

[〔↗ AI 安装指南〕](AI-INSTALL.md#ai-安装指南)

### 实时控制

**选择字符。** 按 **Ctrl + Alt + M** 打开面板。默认字库含 90 个字符，以半角片假名为主，搭配数字、符号和 A–F。可分别勾选「简体汉字」和「繁体汉字」，最多混入 88 个汉字。字库选项与界面语言互不影响。

在「自定义字符」中输入最多 128 个不同字符，点击「应用」或按回车即可替换默认字库。例如输入 `星河雲海月光0123`。只想显示自己输入的字符时，请取消两个汉字选项。清空输入框并应用，再取消两个选项，即可恢复原字库且保留滑块设置。空白和重复字符会自动过滤。字库保存在本机，并在同源窗口间同步，请勿输入私人信息。

雨丝从上往下依次点亮固定位置的字符，三种字号和速度形成层次，中央阅读区更暗。使用宽字符时会自动增加最小列距。点击「重置」会同时重置字库和滑块，保留界面语言。

**不透明度调至 0%** 时，字符雨会清空画布并停止绘制计时。调高或重置即可恢复，隐藏、暂停或启用减少动态效果的窗口仍保持停止。共享设置的窗口同步生效，不影响 Codex 任务。

按 **Ctrl + Alt + M** 打开面板，拖动 **字符大小**，也可选中滑块后按方向键。范围为 50%–200%，每档 5%。100% 时三层字号分别为 12、14、16 个 CSS 像素。行距和头部光晕随字号缩放。高密度下放大字符时，程序会留出足够的列距，因此同屏雨丝可能减少。正文大小、页面缩放和下落速度保持不变。

页面缩放仍会改变整页的显示大小。例如，页面缩放为 140% 时，将字符大小设为 70%，雨字高度接近两项均为 100% 的效果。按 **Esc** 关闭面板。重置会将密度、字符大小和速度恢复到 100%，不透明度恢复到 26%。滑块设置保存在本机，在共享同一存储的窗口间同步。暂停只影响当前窗口。系统的减少动态效果设置优先。

可在面板的**语言**菜单中选择 **English**、**简体中文**或**繁體中文**（台湾），切换后立即生效。默认采用 Codex 客户端报告的语言，不支持时使用英文。语言偏好与字符雨设置分开保存在本机，并在同源面板之间同步。如果本机存储不可用，所选语言仅在当前会话中生效。重置字符雨设置会保留语言偏好。部分命令行和安装诊断信息可能仍以原语言显示。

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
