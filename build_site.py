#!/usr/bin/env python3
"""Build static Pages artifact: merge JSON data + convert story MD → HTML JSON."""
import html
import json
import re
import shutil
from collections import Counter
from datetime import date
from pathlib import Path

import markdown as md_lib

BASE = Path(__file__).resolve().parent
DATA = BASE / "data"
SITE = BASE / "site"
STORY_SRC = BASE / "content" / "story"
DLC01_SRC = STORY_SRC / "dlc01"

SECTIONS = [
    "guides_zh", "guides_en", "guides_ja",
    "videos_hot_zh", "videos_hot_en", "videos_hot_ja",
    "videos_new_zh", "videos_new_en", "videos_new_ja",
    "bahamut",
    "tweets_zh", "tweets_en", "tweets_ja",
    "faq", "meta",
]

# Reader chapters (ordered). 目錄大綱 / 全稿 stay in content/story for maintenance only.
STORY_PUBLISH = [
    "00_前言與劇透警告.md",
    "01_繼任日血祭.md",
    "02_亂世初至.md",
    "03_二俣與三方原.md",
    "04_濱松熔爐.md",
    "05_鞍馬天狗.md",
    "06_三障靈樹.md",
    "07_邪馬台裂隙.md",
    "08_歸日初刃.md",
    "09_幕末希望.md",
    "10_靈樹成林.md",
    "11_改命異城.md",
    "12_天守蛭子.md",
    "13_斬與赦.md",
    "99_人物小傳與時間線.md",
]

# DLC01 reader chapters. 目錄大綱 / 全稿 stay in content/story/dlc01 for maintenance only.
DLC01_PUBLISH = [
    "DLC01_00_慶安地獄變_導讀與本篇連結.md",  # 導讀與本篇連結（必先）
    "DLC01_01_夢導慶安.md",
    "DLC01_02_隻眼與使節.md",
    "DLC01_03_張孔堂風雲.md",
    "DLC01_04_道灌山正雪.md",
    "DLC01_05_暫歇與未完.md",
    "DLC01_99_人物與缺口.md",
]

MD = md_lib.Markdown(extensions=["tables", "fenced_code", "nl2br", "sane_lists"])


def chapter_id(filename: str, prefix: str = "ch") -> str:
    stem = Path(filename).stem
    # DLC01_00_… / DLC01_99_… → dlc01-00
    m = re.match(r"^DLC0*(\d+)_(\d+)", stem, flags=re.I)
    if m:
        return f"dlc{int(m.group(1)):02d}-{m.group(2)}"
    m = re.match(r"^(\d+)", stem)
    return f"{prefix}-{m.group(1)}" if m else f"{prefix}-{stem}"


def chapter_title(text: str, fallback: str) -> str:
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].strip()
    return fallback


def _plain_h2_title(h2_html: str) -> str:
    inner = re.sub(r"^<h2>|</h2>$", "", h2_html, flags=re.I)
    return re.sub(r"<[^>]+>", "", inner).strip()


def wrap_ending_sections(html: str, lang: str = "zh") -> str:
    """Wrap A｜/B｜/共通 h2 blocks so dual endings stay visually distinct."""
    parts = re.split(r"(<h2>.*?</h2>)", html, flags=re.I | re.S)
    out = []
    i = 0
    while i < len(parts):
        part = parts[i]
        if re.match(r"<h2>", part, flags=re.I):
            title = _plain_h2_title(part)
            body = parts[i + 1] if i + 1 < len(parts) else ""
            cls = badge = None
            if re.match(r"A\s*[|｜]", title):
                cls = "story-ending story-ending-a"
                badge = "Ending A | Execution" if lang == "en" else "結局 A｜處刑"
            elif re.match(r"B\s*[|｜]", title):
                cls = "story-ending story-ending-b"
                badge = "Ending B | The Kagemusha" if lang == "en" else "結局 B｜影武者"
            elif title.startswith("共通") or title.lower().startswith("common"):
                cls = "story-ending story-ending-common"
                badge = "Common Resolution" if lang == "en" else "共通收束"
            if cls:
                out.append(
                    f'<div class="{cls}">'
                    f'<div class="story-ending-badge">{badge}</div>'
                    f"<h2>{title}</h2>{body}</div>"
                )
                i += 2
                continue
            out.append(part)
            i += 1
            continue
        out.append(part)
        i += 1
    return "".join(out)


def _load_chapters(src: Path, filenames: list[str], wrap_13: bool = False) -> list[dict]:
    """中文章節 + content/story/en/ 對應英文檔合併（缺英文時欄位為空，前端 fallback 中文）。"""
    en_src = STORY_SRC / "en" / src.relative_to(STORY_SRC)
    chapters = []
    for fname in filenames:
        path = src / fname
        if not path.exists():
            continue
        raw = path.read_text(encoding="utf-8")
        title = chapter_title(raw, Path(fname).stem)
        MD.reset()
        html = MD.convert(raw)
        if wrap_13 and fname.startswith("13_"):
            html = wrap_ending_sections(html)
        title_en = html_en = ""
        en_path = en_src / fname
        if en_path.exists():
            raw_en = en_path.read_text(encoding="utf-8")
            title_en = chapter_title(raw_en, "")
            MD.reset()
            html_en = MD.convert(raw_en)
            if wrap_13 and fname.startswith("13_"):
                html_en = wrap_ending_sections(html_en, lang="en")
        chapters.append({
            "id": chapter_id(fname),
            "file": fname,
            "title": title,
            "html": html,
            "title_zh": title,
            "html_zh": html,
            "title_en": title_en,
            "html_en": html_en,
        })
    return chapters


def build_story() -> dict:
    """Convert published chapter markdown → HTML payload for the 劇情小說 tab.

    Schema (volumes): one JSON for a single loadStory() call.
      {
        title, subtitle,
        volumes: [ { id, title, short_title, blurb, chapters, chapter_count }, … ],
        chapters,          # backward-compat alias = 本篇 chapters
        chapter_count      # 本篇章數（既有 UI 語意）
      }
    """
    if not STORY_SRC.is_dir():
        return {
            "title": "仁王3｜章回小說",
            "volumes": [],
            "chapters": [],
            "chapter_count": 0,
            "error": "content/story 目錄不存在",
        }

    main_chapters = _load_chapters(STORY_SRC, STORY_PUBLISH, wrap_13=True)
    dlc01_chapters = _load_chapters(DLC01_SRC, DLC01_PUBLISH, wrap_13=False)

    volumes = [
        {
            "id": "main",
            "title": "本篇",
            "short_title": "本篇",
            "title_en": "Main Story",
            "short_title_en": "Main Story",
            "blurb": "元和八年繼任日 → 天守決戰與斬／赦雙結局",
            "blurb_en": "Succession Day in Genna 8 → the keep-top duel and the dual endings of Sever / Spare",
            "chapters": main_chapters,
            "chapter_count": len(main_chapters),
        },
        {
            "id": "dlc01",
            "title": "DLC01 慶安地獄變",
            "short_title": "DLC01 慶安地獄變",
            "title_en": "DLC01: The Keian Hell Scroll",
            "short_title_en": "DLC01: Keian Hell Scroll",
            "blurb": "家光就任後 → 1651 慶安；A斬／B赦皆可接；請先讀導讀",
            "blurb_en": "After Iemitsu's accession → Keian, 1651; follows either Ending A or B; read the guide first",
            "chapters": dlc01_chapters,
            "chapter_count": len(dlc01_chapters),
        },
    ]

    return {
        "title": "仁王3｜章回小說體全稿",
        "subtitle": "原創敘事改寫 · 非官方劇本 · 含本篇與 DLC01",
        "volumes": volumes,
        # Backward compatible: flat chapters = 本篇 only (既有 15 章語意不變)
        "chapters": main_chapters,
        "chapter_count": len(main_chapters),
    }



# ---------- 決策層正規化（2026-12-18 重構，單機動作遊戲版） ----------
# nioh3 無賽季/BD meta 過期問題，決策層是「依需求找攻略」：
# guides_all 三語合併（分類中文名、found_days_ago、is_new）、
# category_stats 各分類筆數、影片 labels 標題關鍵字標籤。
# 只寫進產出的 site.json，不回寫 data/ 原始快照；app.py import 同一支。
CATEGORY_ZH = {
    "boss": "Boss 攻略", "build": "配裝 Build", "weapon": "武器流派",
    "beginner": "新手入門", "walkthrough": "流程任務", "collect": "收集要素",
    "trophy": "白金成就", "news": "情報更新", "general": "綜合",
}
NEW_DAYS = 30  # found_date 在此天數內標「新」

VIDEO_LABELS = [
    ("Boss教學", ["boss", "ボス", "打法", "攻略法"]),
    ("無傷", ["無傷", "no damage", "no hit", "ノーダメージ", "ノーヒット"]),
    ("收集", ["收集", "全收集", "collectible", "収集", "コンプリート"]),
    ("全流程", ["全流程", "流程攻略", "walkthrough", "playthrough", "実況", "攻略チャート"]),
    ("新手", ["新手", "入門", "beginner", "初心者", "始め方"]),
    ("配裝", ["配裝", "build", "ビルド", "装備構成", "輪椅"]),
    ("教學", ["教學", "解析", "怎麼", "how to", "tutorial", "guide", "解説", "やり方"]),
]


def video_labels(title):
    t = (title or "").lower()
    return [label for label, kws in VIDEO_LABELS if any(k in t for k in kws)]


def _found_days_ago(raw, today):
    try:
        return max((today - date.fromisoformat(str(raw)[:10])).days, 0)
    except (ValueError, TypeError):
        return None


try:
    from opencc import OpenCC
    _S2TWP = OpenCC("s2twp")
except Exception:  # 本機未裝 opencc 時不轉換（workflow 會依 requirements 安裝）
    _S2TWP = None


def to_traditional(text):
    """簡體→繁體（台灣用語）；只用於產出 site.json，不回寫 data/。"""
    if not text or _S2TWP is None:
        return text
    out = _S2TWP.convert(str(text))
    return out.replace("游戲", "遊戲").replace("制作", "製作")


def enrich(merged, today=None):
    """就地補上 guides_all / category_stats / 影片 labels，回傳 merged。"""
    today = today or date.today()
    guides_all = []
    for lang in ("zh", "en", "ja"):
        for g in merged.get(f"guides_{lang}") or []:
            item = dict(g)
            item["lang"] = item.get("lang") or lang
            if item["lang"] == "zh":  # 中文攻略多為簡體來源，產出層轉繁體
                item["title"] = to_traditional(item.get("title"))
                item["snippet"] = to_traditional(item.get("snippet"))
            item["category_zh"] = CATEGORY_ZH.get(item.get("category"), item.get("category") or "綜合")
            days = _found_days_ago(item.get("found_date"), today)
            item["found_days_ago"] = days
            item["is_new"] = days is not None and days <= NEW_DAYS
            guides_all.append(item)
    guides_all.sort(key=lambda g: g.get("found_date") or "", reverse=True)
    merged["guides_all"] = guides_all

    stats = {}
    for lang in ("zh", "en", "ja"):
        counts = Counter(g.get("category") or "general"
                         for g in guides_all if g["lang"] == lang)
        stats[lang] = [
            {"category": cat, "category_zh": CATEGORY_ZH.get(cat, cat), "count": n}
            for cat, n in counts.most_common()
        ]
    merged["category_stats"] = stats

    for key, val in merged.items():
        if key.startswith("videos_") and isinstance(val, list):
            for v in val:
                v["labels"] = video_labels(v.get("title"))
    return merged


# ---------- SEO 基礎包（2026-12-18） ----------
# head meta/OG/JSON-LD 在 templates/index.html；此處產出 robots.txt / sitemap.xml /
# llms.txt，並把中文攻略前 50 筆預渲染進 site/index.html 的 <!--PRERENDER--> 佔位，
# 讓搜尋引擎不跑 JS 也讀得到攻略標題與外連；JS 載入後 renderGuides() 照常覆蓋。
# Flask 本機版直接 render template，佔位為空註解，不受影響。
SITE_URL = "https://franky5440-afk.github.io/nioh3/"
PRERENDER_LIMIT = 50
PRERENDER_SNIPPET_CHARS = 80


def prerender_guides_html(guides_all, limit=PRERENDER_LIMIT):
    """中文攻略前 N 筆靜態 HTML：標題外連＋分類中文名＋摘要截斷，外部文字全 escape。"""
    items = []
    for g in guides_all or []:
        if g.get("lang") != "zh":
            continue
        url = str(g.get("url") or "")
        title = str(g.get("title") or "").strip()
        if not title or not url.startswith(("https://", "http://")):
            continue
        category = str(g.get("category_zh") or CATEGORY_ZH.get(g.get("category"), "綜合"))
        snippet = re.sub(r"\s+", " ", str(g.get("snippet") or "")).strip()
        if len(snippet) > PRERENDER_SNIPPET_CHARS:
            snippet = snippet[:PRERENDER_SNIPPET_CHARS].rstrip() + "…"
        items.append(
            "<li>"
            f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">'
            f"{html.escape(title)}</a> "
            f"<span>{html.escape(category)}</span>"
            + (f"<p>{html.escape(snippet)}</p>" if snippet else "")
            + "</li>"
        )
        if len(items) >= limit:
            break
    if not items:
        return ""
    return (
        '<section class="prerender-guides" aria-label="中文攻略列表">'
        "<h3>最新中文攻略</h3><ul>" + "".join(items) + "</ul></section>"
    )


def robots_txt():
    return f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}sitemap.xml\n"


def sitemap_xml(today=None):
    lastmod = (today or date.today()).isoformat()
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"  <url><loc>{SITE_URL}</loc><lastmod>{lastmod}</lastmod></url>\n"
        "</urlset>\n"
    )


def llms_txt():
    return f"""# 仁王3 攻略武庫 | Nioh 3 Guide Hub

> 仁王3（Nioh 3）攻略彙整站：彙整全網中文、英文、日文三語攻略與影片，每日自動更新。

線上版：{SITE_URL}

## 主要內容

- 攻略庫（三語：中文 / English / 日本語）：依分類篩選——Boss 攻略、配裝 Build、武器流派、收集要素、白金成就（獎盃）、流程任務、新手入門、情報更新；可依關鍵字、來源與新增日期篩選排序，點開看摘要後跳原站閱讀
- 攻略影片：YouTube 熱門攻略影片 TOP10 與最新發布影片，分中文、英文、日文區，標題自動標籤（Boss教學／無傷／收集／全流程／新手／配裝／教學）
- 巴哈討論：巴哈姆特仁王哈啦區最新討論
- X 推文：含「仁王3 / Nioh 3」的相關推文與官方 @nioh_game 動態，分三語區
- 攻略錦集：每日整理的熱門問答（中英雙版），依新手入門、配裝流派、Boss 打法、收集要素、系統機制、武器技能分類，附來源連結
- 劇情小說：原創章回小說體長稿改寫（非官方劇本，含劇透警告），含本篇與 DLC01

## 更新方式

每日自動更新：GitHub Actions 每日 UTC 00:00（台北 08:00）執行爬蟲彙整新攻略、影片、討論與推文，重新建置靜態站並發布 GitHub Pages。攻略庫為累積式（URL 去重併入），影片與巴哈區為每日快照。
"""


def main():
    merged = {}
    for name in SECTIONS:
        p = DATA / f"{name}.json"
        merged[name] = json.loads(p.read_text(encoding="utf-8")) if p.exists() else ({} if name in ("meta", "faq") else [])

    enrich(merged)
    story = build_story()

    if SITE.exists():
        shutil.rmtree(SITE)
    (SITE / "data").mkdir(parents=True)
    payload = json.dumps(merged, ensure_ascii=False)
    (DATA / "site.json").write_text(payload, encoding="utf-8")
    (SITE / "data" / "site.json").write_text(payload, encoding="utf-8")

    story_payload = json.dumps(story, ensure_ascii=False)
    (DATA / "story.json").write_text(story_payload, encoding="utf-8")
    (SITE / "data" / "story.json").write_text(story_payload, encoding="utf-8")

    template = (BASE / "templates" / "index.html").read_text(encoding="utf-8")
    index_html = template.replace(
        "<!--PRERENDER-->", prerender_guides_html(merged.get("guides_all")), 1
    )
    (SITE / "index.html").write_text(index_html, encoding="utf-8")
    (SITE / "robots.txt").write_text(robots_txt(), encoding="utf-8")
    (SITE / "sitemap.xml").write_text(sitemap_xml(), encoding="utf-8")
    (SITE / "llms.txt").write_text(llms_txt(), encoding="utf-8")
    # Google Search Console 驗證檔（勿刪，刪了驗證會失效）
    (SITE / "google7de6304cb8cc2ca7.html").write_text(
        "google-site-verification: google7de6304cb8cc2ca7.html", encoding="utf-8")
    shutil.copytree(BASE / "static", SITE / "static")
    vol_summary = ", ".join(
        f"{v['id']}={v['chapter_count']}" for v in story.get("volumes", [])
    )
    print(
        f"site built: {len(merged.get('guides_all') or [])} guides, "
        f"{sum(len(merged[k]) for k in ('videos_hot_zh', 'videos_hot_en', 'videos_new_zh', 'videos_new_en'))} videos, "
        f"story volumes=[{vol_summary}] main_chapters={story.get('chapter_count', 0)}"
    )


if __name__ == "__main__":
    main()
