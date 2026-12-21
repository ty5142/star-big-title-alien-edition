# 星际公民大标题叠加层

> **本项目是 [GrakePch](https://github.com/GrakePch) 的 [Star Big Title](https://github.com/GrakePch/star-big-title) 的社区分支（Alien Edition）。**
> 原版应用的遥测连接、抵达检测、设置与中文地名均为 GrakePch 的成果。本分支将抵达提示改为《异形》（1979）风格的绿色终端信息框。关于本版本的问题请在本分支的 GitHub 提交 Issue，请勿联系原作者。详见英文 [README](README.md)。
>
> **AI 声明：** 本分支的改动（代码、音效剪辑与处理、地点描述、说明文字与截图）由 Anthropic 的 AI 模型 Claude 按照 ty5142 的指示制作，ty5142 负责选择音效、配色与设计，并在游戏中测试和审核。本声明仅涉及本分支的改动，原版 Star Big Title 为 GrakePch 的作品。
>
> 以下为原版说明（联系方式已移除）。


[English](README.md) · 简体中文

一款为《星际公民》打造的电影感地点标题叠加工具，灵感来自《控制》，基于官方遥测 API 实现。

抵达新地点时，地点名称会在屏幕中央显示 3 秒。可选英文、中文或英文搭配中文副标题。标题音效可调节音量，也可关闭。

<p align="center">
  <img src="docs/settings-en.png" width="500" alt="Star Big Title 英文设置界面，预览十字军双语标题，音效音量为 35%">
</p>

## 快速上手

1. 从 **Releases** 下载 **Windows x64** 版 EXE，双击运行。
2. 在《星际公民》中打开 **Options → Comms, FOIP, VR &amp; Head Tracking**，将 **Local Services Access** 设为 **Local Only**，将 **Game Telemetry** 设为 **Yes**。
3. 点击 **Game Telemetry Passphrase** 复制口令，粘贴到 Star Big Title 中，点击「连接」。

请保持游戏在前台运行，建议使用窗口或无边框模式。按 **Ctrl + Alt + F8** 可重播当前地点标题。关闭设置窗口后，应用会继续在系统托盘中运行。

## 隐私与许可

遥测数据仅在本机处理，不保存飞行记录。应用会在本机加密保存口令，用于自动重连。点击「清除口令」即可删除。

原创代码和音效采用 [MIT 许可](LICENSE)。中文地名来自星际公民汉化组的 [TheWanderingCitizen/SCCL](https://github.com/TheWanderingCitizen/SCCL) 仓库。汉化文本及其改编按 [CC BY-NC-SA 4.0（署名—非商业性使用—相同方式共享）](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 发布。

本项目由社区独立开发，未获 RSI 或 Cloud Imperium Games 背书或支持。详见[第三方声明](THIRD_PARTY_NOTICES.txt)。

**技术支持**：请在本分支的 GitHub 页面提交 Issue。
