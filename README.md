# 仁王3 攻略武庫 Nioh 3 Guide Hub

**線上版：https://franky5440-afk.github.io/nioh3/**

本機自用攻略聚合站。所有資料僅存放於本工作區 `data/`，每日由排程自動更新。

- 線上版：GitHub Actions 每日 UTC 00:00（台北 08:00）雲端執行 `scraper.py` → 建置靜態站 → 自動發布 GitHub Pages，並將資料 commit 回本 repo
- 本機版：cron 每天 08:00 執行 `update.sh`，Flask 服務於 `http://127.0.0.1:8765`

## 啟動網站

```bash
./start.sh          # 啟動於 http://127.0.0.1:8765
./stop.sh           # 停止
```

首次使用需先建環境：

```bash
python3 -m venv venv
./venv/bin/pip install -r requirements.txt
```

## 分頁功能

| 分頁 | 內容 | 資料檔 |
|------|------|--------|
| 攻略庫 | 全網搜尋文字／圖文攻略，累積式攻略庫；決策層篩選：語言（中文/English/日本語）、分類 chips（Boss、配裝、武器、新手、流程、收集、白金、情報，附筆數）、關鍵字、來源、排序（最近新增/標題），卡片點開抽屜看完整摘要再跳原站，30 天內新增標「新」 | `data/guides_{zh,en,ja}.json` |
| 熱門影片 TOP10 | YouTube 每日熱門攻略影片（依觀看數），分中文、英文、日文區；標題自動標籤（Boss教學/無傷/收集/全流程/新手/配裝/教學），可切換只看教學／無傷 | `data/videos_hot_{zh,en,ja}.json` |
| 最新影片 | YouTube 每日最新發布攻略影片各 10 部，分中文、英文、日文區 | `data/videos_new_{zh,en,ja}.json` |
| 巴哈討論區 | 巴哈姆特仁王哈啦區（bsn=8448）最新 10 篇討論（已排除置頂公告） | `data/bahamut.json` |
| X 推文 | X（Twitter）上含「仁王3 / Nioh 3」的相關推文與官方 @nioh_game 動態，累積式，分中文、英文、日文區 | `data/tweets_{zh,en,ja}.json` |

頂部搜尋框可跨全部內容（攻略＋影片＋討論＋推文）以關鍵字搜尋。

## 每日更新

- 雲端：GitHub Actions schedule（`.github/workflows/deploy.yml`），可手動觸發：`gh workflow run deploy.yml`
- 本機：cron 已設定每天 08:00 執行 `update.sh`；手動更新：`./update.sh`

更新來源：
- 攻略庫：DuckDuckGo 網頁搜尋（ddgs）
- YouTube：yt-dlp（不需 API key）
- 巴哈姆特：HTML 解析
- X 推文：ddgs 站內搜尋（site:x.com）＋ syndication 官方帳號時間軸（免 API key；推文日期由 status id 直接換算）

語言分區判定：標題或摘要含假名、或網域為 .jp → 日文區；含中日韓字元 → 中文區；其餘 → 英文區。三區各自獨立累積，不會互相混雜。

## SEO

線上版（GitHub Pages）有 SEO 基礎包，讓搜尋引擎不跑 JS 也讀得到內容：

- `templates/index.html` head：meta description、robots `index,follow`、canonical（https://franky5440-afk.github.io/nioh3/）、Open Graph、Twitter card、JSON-LD `WebSite`
- `build_site.py` 建置時產出 `site/robots.txt`、`site/sitemap.xml`（首頁 URL，lastmod 為 build 日期）、`site/llms.txt`（給 AI 助理看的站點簡介）
- 預渲染：build 時把中文攻略前 50 筆（標題外連＋分類＋摘要）寫進 `site/index.html` 的 `<!--PRERENDER-->` 佔位，JS 載入後照常重渲染覆蓋；Flask 本機版佔位為空，不受影響

## 專案結構

```
nioh3/
├── app.py                     # Flask 本機伺服器（127.0.0.1:8765）
├── scraper.py                 # 每日爬蟲：攻略庫 / YouTube 熱門+最新 / 巴哈討論
├── build_site.py              # 彙整 data/*.json → site/ 靜態站（Pages artifact）
├── start.sh / stop.sh         # 本機網站啟停
├── update.sh                  # cron 每日更新入口（scraper + build）
├── requirements.txt
├── AGENTS.md                  # 維護規範（給 AI 助手看的工作守則，人也可參考）
├── templates/index.html       # 單頁前端
├── static/style.css, app.js   # 樣式與邏輯（搜尋在瀏覽器本地執行）
├── .github/workflows/deploy.yml  # 每日雲端爬蟲 + Pages 自動部署
└── data/
    ├── guides_{zh,en,ja}.json     # 攻略庫（累積式，URL 去重）
    ├── videos_hot_{zh,en,ja}.json # 熱門影片 TOP10（每日覆寫）
    ├── videos_new_{zh,en,ja}.json # 最新影片（每日覆寫）
    ├── bahamut.json               # 巴哈最新討論（每日覆寫）
    ├── tweets_{zh,en,ja}.json     # X 推文（累積式，tid 去重，每語言上限 250 筆）
    ├── meta.json                  # 各區最後更新時間
    ├── site.json                  # 前端讀取的彙整檔（build_site.py 產生）
    └── (縮圖不存放，前端直連 i.ytimg.com)
```

## 疑難排解

- **攻略庫掃不到新資料**：DuckDuckGo 有速率限制，同批關鍵字短時間內重跑會被擋，等隔天排程即可
- **push 被拒**：雲端 bot 每天會 commit 新資料，先 `git pull --rebase`；若 `data/*.json` 衝突，以本地較新資料為準（`git checkout --theirs -- data/`）再 `rebase --continue`
- **線上沒更新**：push 不會自動發布，需 `gh workflow run deploy.yml --ref main`
- **巴哈解析失敗**：scraper 會保留前一日資料並記錄於 `logs/scraper.log`，不會覆蓋成空檔

維護此專案的完整工作規範見 [AGENTS.md](AGENTS.md)。

## 日誌

- `logs/scraper.log` — scraper 完整記錄
- `logs/cron.log` — cron 執行輸出
- `logs/server.log` — 網站伺服器輸出

## 授權

本專案採用 [Apache License 2.0](LICENSE)。歡迎自由使用、修改、二次開發或商用，但需保留原始著作權聲明，並在你修改過的檔案中註明有修改；衍生專案請標明來源於此 repo。
