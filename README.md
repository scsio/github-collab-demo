# GitHub 协作体验馆

一个面向 GitHub 初学者的中文交互式演示。跟随引导，从功能分支一路体验到版本发布；也可以通过侧边栏自由查看各个功能。

> 所有数据均为本地模拟，不会连接或修改真实 GitHub 仓库。

## 演示内容

- 仓库：查看项目文件、统计信息，并尝试收藏或复制仓库地址
- 分支与提交：创建功能分支、记录一次提交
- Issue：创建待办事项
- Pull request：发起改动、检查状态并模拟合并
- 代码审查：查看示例 diff 并批准审查
- Actions：运行模拟 CI 检查
- Release：合并后发布 `v1.0.0`

## 本地运行

需要 Node.js 20.19+ 或 22.12+。

```bash
npm install
npm run dev
```

验证生产构建：

```bash
npm run build
```

## 自动部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages。首次部署完成后，可在仓库的 **Settings → Pages** 查看网站地址。
