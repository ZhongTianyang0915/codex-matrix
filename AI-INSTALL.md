# AI-assisted installation

[〔→ English〕](#english) · [〔→ 简体中文〕](#ai-安装指南) · [〔→ 繁體中文（臺灣）〕](#ai-輔助安裝指南)

## English

Read about the debugging port and how to restore your appearance before installing. [〔↗ Codex Matrix README〕](README.md#english)

Copy the following request into a local coding assistant with Windows access.

> Install Codex Matrix from this extracted repository for my current Windows user. Read `README.md` and inspect the scripts. Confirm Windows x64, the `OpenAI.Codex` Store package, `app\ChatGPT.exe` and the existing `config.toml` in `CODEX_HOME` (default `~/.codex/config.toml`). Keep all credentials and conversation files private. Before running the installer, explain that other programs on this computer may access the running session through the loopback debugging port until Codex quits. Run `.\Install.cmd -NoLaunch` from the repository root. Add `-Intro` only if I request the opening animation. Leave any running Codex process, security controls, startup settings and other shortcuts in place. Check the exit code, desktop shortcut target, font registration, runtime executables, appearance snapshot and the three configured colors. Keep the full configuration private. If Codex is running, remind me to save work, quit from the notification area and reopen using **Codex Matrix Rain**. Otherwise launch the new shortcut. Report which checks passed and whether you saw the live rain. To revert on request, quit Codex first and use `Restore.cmd`. Keep shared fonts installed.

The rain panel lets you switch languages with **Ctrl + Alt + M**. Some command-line and installer diagnostics may appear in their original languages.

For an isolated install test, install the Microsoft Store version of Codex first and start with an empty `%TEMP%\CodexMatrix-Installer-Test` directory. Run these commands from the extracted repository. The first downloads the runtimes and creates a test shortcut and configuration in that directory. The second restores the test configuration and removes the test shortcut. The test skips font registration and does not launch Codex.

```powershell
powershell.exe -NoProfile -File .\Setup.ps1 -TestInstall
powershell.exe -NoProfile -File .\Setup.ps1 -TestInstall -Restore
```

---

## AI 安装指南

安装前，请先阅读本机调试端口的风险和外观还原方法。[〔↗ Codex Matrix 说明〕](README.md#简体中文)

将下面的要求交给能操作本机 Windows 的 AI 助手。

> 请为当前 Windows 用户安装解压目录中的 Codex Matrix。先阅读 `README.md` 和脚本，确认 Windows x64、Microsoft Store 的 `OpenAI.Codex` 应用包、`app\ChatGPT.exe` 和 `CODEX_HOME` 中现有的 `config.toml`（默认 `~/.codex/config.toml`）。请保护凭据和聊天文件。运行安装程序前，先说明在完全退出 Codex 前，同一台电脑上的其他程序可能通过本机回环调试端口访问当前会话。在项目根目录执行 `.\Install.cmd -NoLaunch`，仅在我要求开场动画时追加 `-Intro`。保留正在运行的 Codex 进程、安全控制、开机启动设置和其他快捷方式。核对退出码、桌面快捷方式目标、字体注册、运行环境的可执行文件、外观备份和三项配色。请勿输出完整配置。若 Codex 正在运行，提醒我保存工作、从系统托盘完全退出，再打开 **Codex Matrix Rain**。否则启动新快捷方式。请说明已验证的项目和是否实际看到字符雨。如需还原，先退出 Codex，再运行 `Restore.cmd`，保留其他应用共用的字体。

按 **Ctrl + Alt + M** 可打开字符雨面板并切换语言。部分命令行和安装诊断信息可能仍以原语言显示。

如需隔离测试，请先安装 Microsoft Store 版 Codex，使用空的 `%TEMP%\CodexMatrix-Installer-Test` 目录，然后在解压目录运行以下命令。第一条会下载运行环境，并在测试目录中创建测试快捷方式和配置。第二条会还原测试配置并移除测试快捷方式。测试不注册字体、不启动 Codex。

```powershell
powershell.exe -NoProfile -File .\Setup.ps1 -TestInstall
powershell.exe -NoProfile -File .\Setup.ps1 -TestInstall -Restore
```

---

## AI 輔助安裝指南

安裝前請先閱讀本機偵錯連接埠的風險與外觀還原方式。[〔↗ Codex Matrix 說明〕](README.md#繁體中文)

將下列要求貼給能操作本機 Windows 的 AI 程式開發助理。

> 請為目前的 Windows 使用者安裝解壓縮資料夾中的 Codex Matrix。先閱讀 `README.md` 和指令碼，確認 Windows x64、Microsoft Store 的 `OpenAI.Codex` 應用程式套件、`app\ChatGPT.exe`，以及 `CODEX_HOME` 中現有的 `config.toml`（預設為 `~/.codex/config.toml`）。請保護所有登入憑證與對話檔案。執行安裝程式前，先說明在完全結束 Codex 之前，同一部電腦上的其他程式可能透過本機回送偵錯連接埠存取目前的工作階段。請在專案根資料夾執行 `.\Install.cmd -NoLaunch`，僅在我要求開場動畫時加入 `-Intro`。保留正在執行的 Codex 處理程序、安全性控制、開機啟動設定與其他捷徑。請核對結束代碼、桌面捷徑目標、字型登錄、執行環境的可執行檔、外觀備份和三項配色。請勿輸出完整設定。若 Codex 還在執行，請提醒我儲存工作、從通知區域完全結束，再用 **Codex Matrix Rain** 重新開啟。否則請使用新捷徑啟動。請回報已驗證的項目，以及是否實際看到即時字元雨。若我要求還原，請先結束 Codex 再執行 `Restore.cmd`，並保留其他應用程式共用的字型。

按 **Ctrl + Alt + M** 可開啟字元雨面板並切換語言。部分命令列與安裝診斷訊息可能仍以原本的語言顯示。

若要在隔離的環境中測試安裝，請先安裝 Microsoft Store 版 Codex，使用空的 `%TEMP%\CodexMatrix-Installer-Test` 資料夾，並在解壓縮後的資料夾執行以下命令。第一個命令會下載執行環境，並在測試資料夾建立測試捷徑與設定。第二個命令會還原測試設定並移除測試捷徑。測試不會登錄字型或啟動 Codex。

```powershell
powershell.exe -NoProfile -File .\Setup.ps1 -TestInstall
powershell.exe -NoProfile -File .\Setup.ps1 -TestInstall -Restore
```
