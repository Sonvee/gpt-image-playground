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
