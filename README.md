# GitHub 开源周报 · 本周涨星榜

每周盘点 GitHub 涨星最快的开源项目，点击卡片直达仓库。

## 自动更新
GitHub Actions 每周五 18:00（北京时间）抓取 GitHub Trending weekly 前 10，
更新 `data.json` 并提交。也可以在 Actions 页面手动触发。

## 部署（二选一，免费）
### GitHub Pages
仓库 Settings → Pages → Source 选 main 分支根目录，保存即可。
数据提交后页面自动刷新。

### Vercel
vercel.com 导入本仓库，框架选 Other，直接部署。
之后每次数据提交，Vercel 自动重新部署。

## 本地预览
`python3 -m http.server 8000` 后打开 http://localhost:8000

## 手动更新数据
`python3 fetch_data.py`