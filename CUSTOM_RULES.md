# 定制分支规则

## 分支更新同步

- `main` 仅用于通过 GitHub 的 Fork Sync 同步官方上游代码。禁止在本地或远端 `main` 上进行任何定制修改，也禁止将 `custom` 合并回 `main`。定制代码和规则文件都只维护在 `custom`。
- 用户在 GitHub 上对 `main` 完成 Fork Sync 后，AI 应协助将更新合并到 `custom`。先用 `git fetch origin` 获取同步后的 `origin/main`，确认工作区中的现有改动已妥善保留，再在 `custom` 分支执行 `git merge --no-ff --no-commit origin/main`。
- 同步必须使用 Merge 并保留合并提交，不使用 Rebase、Squash 或 Cherry-pick 替代。遇到冲突时仅在 `custom` 上处理，兼顾官方更新与定制行为；无法确定取舍时，请用户确认。合并结果由用户审查后提交和推送。

### Git 操作示例

在 GitHub 上完成 `main` 的 Fork Sync 后，在本地仓库根目录按步骤执行。

1. 检查工作区。如果有未提交改动或正在进行的合并，先处理完再继续。

   ```sh
   git status
   ```

2. 获取远端更新，切换到 `custom`，查看尚未合入的官方提交。如果 `git log` 没有输出，本次无需合并。

   ```sh
   git fetch origin
   git switch custom
   git log --oneline HEAD..origin/main
   ```

3. 确认当前分支是 `custom` 后开始合并。`--no-ff` 确保有更新时使用合并提交，`--no-commit` 留出审查合并结果的机会。

   ```sh
   git branch --show-current
   git merge --no-ff --no-commit origin/main
   ```

   如有冲突，先列出冲突文件，逐个编辑解决后再暂存。将示例路径替换为实际文件路径。

   ```sh
   git diff --name-only --diff-filter=U
   git add -- "path/to/resolved-file"
   ```

4. 确认没有未解决的冲突，检查暂存区中的合并结果。如需在提交前取消本次合并，执行 `git merge --abort`。

   ```sh
   git status
   git diff --cached --check
   git diff --cached
   ```

5. 审查通过后，由用户提交合并并推送到远端 `custom`。

   ```sh
   git commit
   git push origin custom:custom
   ```

## 网页公开配置

- 在 [public/config.js](./public/config.js) 中维护网页公开配置。`app_title` 控制浏览器标签页、应用顶栏和「关于」页的标题，`app_title_link` 控制点击顶栏 Logo 或标题时打开的地址。业务代码从 `src/lib/appConfig.ts` 导入 `appConfig`。
- 网页构建会原样复制 `config.js`。部署后可直接修改站点中的该文件，刷新页面即可读取新值。PWA 安装清单和桌面原生窗口标题仍由各自的静态配置设置。
- `app_download_show` 控制顶栏的「下载客户端」入口和整条「推荐使用全新的客户端」启动公告，默认 `false`。设为 `true` 时，符合条件的 Windows 网页端会显示这条公告，顶栏下载入口在宽屏下显示。
- `app_author_show` 控制操作指南的作者区和设置中的「关于」栏目，默认 `false`。生产构建随附 `LICENSE` 和 `third-party-notices.txt`。
- `app_auto_update` 默认 `false`，关闭启动时的自动检查并隐藏习惯配置中的「更新」板块。设为 `true` 时，是否自动检查由用户的「自动检查更新」偏好决定。
- `app_api_url` 设置站点统一使用的 API URL。非空时，设置中的 API URL 为只读，直连请求使用该地址。清空后恢复各 API 配置保存的地址。启用 API 代理时，请求仍由部署端转发。
- `app_response_format` 设为 `'b64_json'` 时锁定「返回 Base64 图片数据」开启。留空时，沿用各 API 配置的选择和服务商的默认规则。
