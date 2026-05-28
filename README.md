# F1 2026 Website

## 文件位置

本项目在：

`C:\Users\54211\Documents\Codex\2026-05-28\google-ai-api-f1-1-2026`

## 推荐运行方式

双击：

`start-web.bat`

它会启动一个本地网页服务，并自动打开：

`http://localhost:8080`

关闭运行窗口即可停止网站。

## Google AI API 403 怎么处理

页面已使用低成本、高吞吐模型：

`gemini-2.5-flash-lite`

网页里也提供了模型下拉框，可切换测试：

- `gemini-2.5-flash-lite`
- `gemini-2.0-flash-lite`
- `gemini-2.5-flash`

如果仍然返回 `HTTP 403`，通常是 API key 权限问题。

如果错误内容是 `Your project has been denied access. Please contact support.`，说明这个 Google Cloud / AI Studio 项目被 Google 拒绝访问 Gemini API。网页代码无法绕过这个限制，需要换一个可用项目创建新 key，或联系 Google 支持解除限制。

1. 在 Google AI Studio 创建 Gemini API key。
2. 确认项目已启用 Generative Language API / Gemini API。
3. 如果 API key 设置了 HTTP referrer 限制，请允许 `http://localhost:8080/*`。
4. 如果你的 key 只能在指定网站使用，直接双击 `index.html` 会失败，请用 `start-web.bat` 运行。
