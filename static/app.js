/* ---------- 全站中英介面（2026-12-19，照 poe2/diablo4 模式） ---------- */
const I18N = {
  zh: {
    heroChip: "每日 08:00 自動更新", heroTitle1: "仁王 三", heroTitle2: "攻略武庫", heroTitle3: "— 全網彙整", heroLede: "攻略・影片・討論・推文，每日自動彙整成一處。<br>中文 / English / 日本語 三區並行，不必再開十個分頁。", heroCue: "探索武庫", ctaGuides: "攻略庫", ctaHot: "熱門影片", ctaNew: "最新影片", ctaBahamut: "巴哈討論", ctaTweets: "X 推文", ctaFaq: "攻略錦集", ctaStory: "劇情小說",
    tabGuides: "攻略庫", tabHot: "熱門影片 TOP10", tabNew: "最新影片", tabBahamut: "巴哈討論區", tabTweets: "X 推文", tabFaq: "攻略錦集", tabStory: "劇情小說",
    searchPlaceholder: "搜尋攻略、影片、討論、推文…", searchBtn: "搜尋", clearSearch: "✕ 清除搜尋",
    guidesTitle: "全網攻略庫", hotTitle: "熱門攻略影片 TOP 10", newTitle: "最新發布攻略影片",
    bahamutTitle: "巴哈姆特 仁王哈啦區 — 最新討論", tweetsTitle: "X（Twitter）仁王3 相關推文", storyTitle: "劇情小說｜仁王3",
    guideKeyword: "關鍵字過濾（標題＋摘要）…", sortFound: "最近新增", sortTitle: "標題", qualityOnly: "只看教學／無傷",
    footerNote: "資料每日自動更新",
    catAll: "全部", allSources: "全部來源", showing: (a, b) => `顯示 ${a} / ${b} 篇`,
    noGuides: "沒有符合條件的攻略，換個關鍵字或分類試試。", noVideos: "沒有符合條件的影片。", noData: "尚無資料。",
    views: (n) => `${n} 觀看`, viewsK: (n) => `${n}K 觀看`, viewsWan: (n) => `${n} 萬觀看`,
    addedOn: (d) => `${d} 新增`, addedToday: "今天新增", addedDays: (n) => `${n} 天前新增`,
    viewGuide: (t) => `查看攻略摘要：${t}`, newTag: "新",
    drawerCat: "分類", drawerSource: "來源", drawerLang: "語言", drawerFound: "新增日",
    relatedVideos: "相關影片", readFull: "去原站看完整攻略",
    replies: (n) => `回應 ${n}`, anonymous: "匿名", openOnX: "在 X 開啟",
    lastUpdated: (t) => `最後更新：${t}`, notUpdated: "尚未更新", lastScan: (t) => `上次完整掃描：${t}`,
    searchResults: (q, n) => `「${q}」搜尋結果：共 ${n} 筆`,
    grpGuides: (n) => `文字 / 圖文攻略（${n}）`, grpHot: (n) => `熱門影片（${n}）`, grpNew: (n) => `最新影片（${n}）`,
    grpBahamut: (n) => `巴哈討論（${n}）`, grpTweets: (n) => `X 推文（${n}）`,
    noResult: (q) => `找不到符合「${q}」的內容。`,
    faqTitle: "攻略錦集", faqKeyword: "關鍵字過濾…", faqAll: "全部", faqEmpty: "沒有符合條件的問答。",
    faqMeta: (n, d) => `共 ${n} 題 · 最新 ${d}`, faqSource: "來源",
    catBoss: "Boss 攻略", catBuild: "配裝 Build", catWeapon: "武器流派", catBeginner: "新手入門",
    catWalkthrough: "流程任務", catCollect: "收集要素", catTrophy: "白金成就", catNews: "情報更新", catGeneral: "綜合",
    faqCatBeginner: "新手入門", faqCatBuild: "配裝流派", faqCatBoss: "Boss打法", faqCatCollect: "收集要素", faqCatSystem: "系統機制", faqCatWeapon: "武器技能",
    labelBoss: "Boss教學", labelNoDamage: "無傷", labelCollect: "收集", labelWalkthrough: "全流程", labelBeginner: "新手", labelBuild: "配裝", labelGuide: "教學",
    storyToc: "章回目錄", storyTocDlc: "DLC01 章回目錄（請先讀導讀）", storyBack: "↑ 回目錄",
    storyMeta: (vol, n, total) => `${vol}｜${n} 章（全站 ${total} 章）`, storyChapters: (n) => `${n} 章`,
    storyEmpty: "尚無劇情小說內容，請稍後再試或等待下次建置。", storyNotBuilt: "尚未建置",
    storyLoadFail: "劇情小說載入失敗，請重新整理頁面後再試。", storyLoadFailMeta: "載入失敗",
  },
  en: {
    heroChip: "Auto-updated daily at 08:00", heroTitle1: "NIOH 3", heroTitle2: "GUIDE HUB", heroTitle3: "— ALL IN ONE", heroLede: "Guides, videos, forum threads and posts, gathered in one place every day.<br>Chinese / English / Japanese sections side by side — no more ten open tabs.", heroCue: "Explore", ctaGuides: "Guides", ctaHot: "Top Videos", ctaNew: "Latest", ctaBahamut: "Bahamut", ctaTweets: "X Posts", ctaFaq: "Guide Q&A", ctaStory: "Story",
    tabGuides: "Guides", tabHot: "Top Videos", tabNew: "Latest Videos", tabBahamut: "Bahamut Forum", tabTweets: "X Posts", tabFaq: "Guide Q&A", tabStory: "Story Novel",
    searchPlaceholder: "Search guides, videos, threads, posts…", searchBtn: "Search", clearSearch: "✕ Clear search",
    guidesTitle: "Guide Library", hotTitle: "Top 10 Guide Videos", newTitle: "Latest Guide Videos",
    bahamutTitle: "Bahamut Nioh Board — Latest Threads", tweetsTitle: "X (Twitter) Nioh 3 Posts", storyTitle: "Story Novel | Nioh 3",
    guideKeyword: "Filter by keyword (title + summary)…", sortFound: "Recently added", sortTitle: "Title", qualityOnly: "Guides / no-damage only",
    footerNote: "Data updated daily",
    catAll: "All", allSources: "All sources", showing: (a, b) => `Showing ${a} / ${b}`,
    noGuides: "No guides match. Try another keyword or category.", noVideos: "No videos match.", noData: "No data yet.",
    views: (n) => `${n} views`, viewsK: (n) => `${n}K views`, viewsWan: (n) => `${n}0K views`,
    addedOn: (d) => `Added ${d}`, addedToday: "Added today", addedDays: (n) => `Added ${n}d ago`,
    viewGuide: (t) => `View guide summary: ${t}`, newTag: "New",
    drawerCat: "Category", drawerSource: "Source", drawerLang: "Language", drawerFound: "Added",
    relatedVideos: "Related videos", readFull: "Read the full guide",
    replies: (n) => `${n} replies`, anonymous: "Anonymous", openOnX: "Open on X",
    lastUpdated: (t) => `Last updated: ${t}`, notUpdated: "Not updated yet", lastScan: (t) => `Last full scan: ${t}`,
    searchResults: (q, n) => `Results for "${q}": ${n}`,
    grpGuides: (n) => `Guides (${n})`, grpHot: (n) => `Top videos (${n})`, grpNew: (n) => `Latest videos (${n})`,
    grpBahamut: (n) => `Bahamut threads (${n})`, grpTweets: (n) => `X posts (${n})`,
    noResult: (q) => `Nothing found for "${q}".`,
    faqTitle: "Guide Q&A", faqKeyword: "Filter by keyword…", faqAll: "All", faqEmpty: "No matching Q&A.",
    faqMeta: (n, d) => `${n} questions · latest ${d}`, faqSource: "Source",
    catBoss: "Boss Guides", catBuild: "Builds", catWeapon: "Weapons", catBeginner: "Beginner",
    catWalkthrough: "Walkthrough", catCollect: "Collectibles", catTrophy: "Trophies", catNews: "News", catGeneral: "General",
    faqCatBeginner: "Beginner", faqCatBuild: "Builds", faqCatBoss: "Boss Fights", faqCatCollect: "Collectibles", faqCatSystem: "Systems", faqCatWeapon: "Weapons & Skills",
    labelBoss: "Boss Guide", labelNoDamage: "No Damage", labelCollect: "Collectibles", labelWalkthrough: "Walkthrough", labelBeginner: "Beginner", labelBuild: "Build", labelGuide: "Guide",
    storyToc: "Contents", storyTocDlc: "DLC01 Contents (read the guide first)", storyBack: "↑ Back to contents",
    storyMeta: (vol, n, total) => `${vol} | ${n} chapters (${total} total)`, storyChapters: (n) => `${n} chapters`,
    storyEmpty: "No story content yet. Please try again later.", storyNotBuilt: "Not built yet",
    storyLoadFail: "Failed to load the story. Please refresh and try again.", storyLoadFailMeta: "Load failed",
  },
};
function t(key, ...args) {
  const v = (I18N[state.lang] || I18N.zh)[key] ?? I18N.zh[key] ?? key;
  return typeof v === "function" ? v(...args) : v;
}
const CAT_KEYS = { boss: "catBoss", build: "catBuild", weapon: "catWeapon", beginner: "catBeginner", walkthrough: "catWalkthrough", collect: "catCollect", trophy: "catTrophy", news: "catNews", general: "catGeneral" };
const catLabel = (c) => t(CAT_KEYS[c] || "catGeneral");
const LABEL_KEYS = { "Boss教學": "labelBoss", "無傷": "labelNoDamage", "收集": "labelCollect", "全流程": "labelWalkthrough", "新手": "labelBeginner", "配裝": "labelBuild", "教學": "labelGuide" };
const labelText = (l) => (LABEL_KEYS[l] ? t(LABEL_KEYS[l]) : l);
const FAQ_CATEGORIES = ["新手入門", "配裝流派", "Boss打法", "收集要素", "系統機制", "武器技能"];
const FAQ_CAT_KEYS = { "新手入門": "faqCatBeginner", "配裝流派": "faqCatBuild", "Boss打法": "faqCatBoss", "收集要素": "faqCatCollect", "系統機制": "faqCatSystem", "武器技能": "faqCatWeapon" };
const faqCatLabel = (c) => t(FAQ_CAT_KEYS[c] || "catGeneral");

const CAT_LABELS = {
  boss: "Boss 攻略", build: "配裝 Build", weapon: "武器流派", beginner: "新手入門",
  walkthrough: "流程任務", collect: "收集要素", trophy: "白金成就", news: "情報更新", general: "綜合",
};

const state = { lang: localStorage.getItem("nioh3-lang") === "en" ? "en" : "zh", faqCat: "", faqText: "", data: null, guidesLang: "zh", hotLang: "zh", newLang: "zh", tweetsLang: "zh", guideCategory: "all", guideKeyword: "", guideSource: "all", guideSort: "found", hotQualityOnly: false, newQualityOnly: false, activeTab: "guides" };
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s == null ? "" : String(s);
  // textContent→innerHTML 只轉義 & < >，不含引號；值會被插進 src/href 屬性，故補上
  return d.innerHTML.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function fmtViews(n) {
  if (typeof n !== "number") return "";
  if (n >= 10000) return t("viewsWan", (n / 10000).toFixed(1).replace(/\.0$/, ""));
  if (n >= 1000) return t("viewsK", (n / 1000).toFixed(1).replace(/\.0$/, ""));
  return t("views", n);
}

const EXT_ICON = '<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>';

const LANG_LABELS = { zh: "中文", en: "English", ja: "日本語" };

function foundLabel(g) {
  if (typeof g.found_days_ago !== "number") return g.found_date ? esc(t("addedOn", g.found_date)) : "";
  if (g.found_days_ago === 0) return t("addedToday");
  return t("addedDays", g.found_days_ago);
}

function guideCard(g) {
  return `<article class="guide-card" data-guide-id="${esc(g.id)}" tabindex="0" role="button" aria-label="${esc(t("viewGuide", g.title))}">
    <h4>${esc(g.title)}</h4>
    <p class="snippet">${esc(g.snippet)}</p>
    <div class="card-foot">
      <span class="tag gold">${esc(catLabel(g.category))}</span>
      ${g.is_new ? `<span class="tag new-tag">${esc(t("newTag"))}</span>` : ""}
      <span>${esc(g.source)}</span>
      <span class="found-label">${foundLabel(g)}</span>
    </div>
  </article>`;
}

function videoCard(v, rank) {
  const vid = esc(v.video_id);
  return `<article class="video-card">
    <a class="thumb-link" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
      <img class="thumb" src="https://i.ytimg.com/vi/${vid}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">
      <span class="play-badge"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
      ${rank != null ? `<span class="rank-badge">${rank}</span>` : ""}
    </a>
    <div class="video-info">
      <h4><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a></h4>
      <div class="video-meta">
        <span class="lang-flag">${v.lang === "zh" ? "中文" : "EN"}</span>
        <span>${esc(v.channel)}</span>
        ${v.views != null ? `<span>👁 ${fmtViews(v.views)}</span>` : ""}
        ${v.date ? `<span>📅 ${esc(v.date)}</span>` : ""}
      </div>
      ${(v.labels || []).length ? `<div class="video-labels">${v.labels.map((l) => `<span class="tag gold">${esc(labelText(l))}</span>`).join("")}</div>` : ""}
    </div>
  </article>`;
}

document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && img.classList.contains("thumb")) img.style.visibility = "hidden";
}, true);

/* ---------- renders ---------- */
function guidesPool() {
  // 線上/本機 site.json 都有 guides_all；舊資料 fallback 三語合併
  if (Array.isArray(state.data.guides_all)) return state.data.guides_all;
  return ["zh", "en", "ja"].flatMap((lang) =>
    (state.data[`guides_${lang}`] || []).map((g) => ({ ...g, lang: g.lang || lang })));
}

function filterGuides() {
  const kw = state.guideKeyword.trim().toLowerCase();
  const words = kw ? kw.split(/\s+/) : [];
  let list = guidesPool().filter((g) => g.lang === state.guidesLang);
  if (state.guideCategory !== "all") list = list.filter((g) => g.category === state.guideCategory);
  if (state.guideSource !== "all") list = list.filter((g) => g.source === state.guideSource);
  if (words.length) {
    list = list.filter((g) => {
      const hay = `${g.title || ""} ${g.snippet || ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }
  list = [...list];
  if (state.guideSort === "title") list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
  else list.sort((a, b) => String(b.found_date || "").localeCompare(String(a.found_date || "")));
  return list;
}

function renderGuideSources() {
  const sel = $("#guideSource");
  if (!sel) return;
  const counts = {};
  for (const g of guidesPool()) {
    if (g.lang === state.guidesLang && g.source) counts[g.source] = (counts[g.source] || 0) + 1;
  }
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (state.guideSource !== "all" && !counts[state.guideSource]) state.guideSource = "all";
  sel.innerHTML = `<option value="all">${esc(t("allSources"))}</option>` +
    top.map(([src, n]) => `<option value="${esc(src)}"${state.guideSource === src ? " selected" : ""}>${esc(src)} (${n})</option>`).join("");
}

function renderGuides() {
  const pool = guidesPool().filter((g) => g.lang === state.guidesLang);
  const counts = {};
  for (const g of pool) counts[g.category] = (counts[g.category] || 0) + 1;
  const cats = ["all", ...Object.keys(CAT_LABELS)];

  $("#guideChips").innerHTML = cats
    .filter((c) => c === "all" || counts[c])
    .map((c) => `<button class="chip ${state.guideCategory === c ? "active" : ""}" data-cat="${c}">${c === "all" ? t("catAll") : catLabel(c)} (${c === "all" ? pool.length : counts[c]})</button>`)
    .join("");

  renderGuideSources();
  const list = filterGuides();
  const countEl = $("#guideCount");
  if (countEl) countEl.textContent = t("showing", list.length, pool.length);
  $("#guideSections").innerHTML = list.length === 0
    ? `<p class="empty-msg">${esc(t("noGuides"))}</p>`
    : `<div class="card-grid">${list.map(guideCard).join("")}</div>`;
}

/* ---------- 攻略詳情抽屜 ---------- */
function relatedVideos(g) {
  // 以標題關鍵詞（去標點後取長詞）比對三語影片標題，最多 3 支
  const words = String(g.title || "").toLowerCase()
    .split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 3).slice(0, 6);
  if (!words.length) return [];
  const pool = ["hot", "new"].flatMap((kind) =>
    ["zh", "en", "ja"].flatMap((lang) => state.data[`videos_${kind}_${lang}`] || []));
  const seen = new Set();
  return pool.filter((v) => {
    if (!v.video_id || seen.has(v.video_id)) return false;
    const hit = words.some((w) => String(v.title || "").toLowerCase().includes(w));
    if (hit) seen.add(v.video_id);
    return hit;
  }).slice(0, 3);
}

function openGuideDrawer(g) {
  const rows = [
    [t("drawerCat"), catLabel(g.category)],
    [t("drawerSource"), g.source],
    [t("drawerLang"), LANG_LABELS[g.lang] || g.lang],
    [t("drawerFound"), g.found_date ? `${g.found_date}${foundLabel(g) ? `（${foundLabel(g)}）` : ""}` : ""],
  ].filter(([, v]) => v);
  const rel = relatedVideos(g);
  $("#drawerBody").innerHTML = `
    <h3 class="drawer-title" id="drawerTitle">${esc(g.title)}</h3>
    ${g.snippet ? `<p class="drawer-snippet">${esc(g.snippet)}</p>` : ""}
    <dl class="drawer-rows">
      ${rows.map(([k, v]) => `<div class="drawer-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    ${rel.length ? `<h4 class="drawer-subtitle">${esc(t("relatedVideos"))}</h4>
      <ul class="drawer-videos">${rel.map((v) => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a>${(v.labels || []).length ? ` ${v.labels.map((l) => `<span class="tag gold">${esc(labelText(l))}</span>`).join(" ")}` : ""}</li>`).join("")}</ul>` : ""}
    <a class="drawer-link" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">${esc(t("readFull"))} ${EXT_ICON}</a>`;
  $("#guideDrawer").classList.remove("hidden");
  $("#guideDrawerBackdrop").classList.remove("hidden");
  document.body.classList.add("drawer-open");
  $("#drawerClose").focus();
}

function closeGuideDrawer() {
  $("#guideDrawer").classList.add("hidden");
  $("#guideDrawerBackdrop").classList.add("hidden");
  document.body.classList.remove("drawer-open");
}

const QUALITY_LABELS = ["教學", "無傷", "Boss教學"];
function qualityFilter(list, on) {
  return on ? list.filter((v) => (v.labels || []).some((l) => QUALITY_LABELS.includes(l))) : list;
}

function renderVideos() {
  const hot = qualityFilter(state.data[`videos_hot_${state.hotLang}`] || [], state.hotQualityOnly);
  const fresh = qualityFilter(state.data[`videos_new_${state.newLang}`] || [], state.newQualityOnly);
  $("#hotGrid").innerHTML = hot.length ? hot.map((v, i) => videoCard(v, i + 1)).join("") : `<p class="empty-msg">${esc(t("noVideos"))}</p>`;
  $("#newGrid").innerHTML = fresh.length ? fresh.map((v) => videoCard(v)).join("") : `<p class="empty-msg">${esc(t("noVideos"))}</p>`;
}

function renderBahamut() {
  const items = state.data.bahamut || [];
  $("#bahaList").innerHTML = items.length ? items.map((b, i) => `
    <div class="thread-item">
      <span class="thread-num">${i + 1}</span>
      <div class="thread-body">
        <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
        <div class="thread-sub"><span>👤 ${esc(b.author) || esc(t("anonymous"))}</span><span>🕒 ${esc(b.time)}</span></div>
      </div>
      ${b.replies ? `<span class="reply-badge">${esc(t("replies", b.replies))}</span>` : ""}
    </div>`).join("") : `<p class="empty-msg">${esc(t("noData"))}</p>`;
}

function renderTweets() {
  const items = state.data[`tweets_${state.tweetsLang}`] || [];
  $("#tweetList").innerHTML = items.length ? items.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openOnX"))}">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("") : `<p class="empty-msg">${esc(t("noData"))}</p>`;
}


const STORY_SPOILER_EN = {
  main: "This full-length chapter novel contains the main story's ending (including the dual endings of Chapter 13) and key twists. Do not read if you have not finished the game or wish to avoid spoilers. Continuing means you accept spoilers. An original narrative retelling, not an official script.",
  dlc01: "This volume is the DLC \u201cThe Keian Hell Scroll\u201d epilogue (after Iemitsu's accession \u2192 1651). It covers where things go after the main ending and key characters; it follows either Ending A (Sever) or B (Spare). Do not read if you have not finished the main story or DLC, or wish to avoid spoilers. An original narrative retelling, not an official script.",
};
const STORY_SPOILER = {
  main: "本章回小說體長稿含主線結局（含第十三回雙結局）與關鍵反轉。未通關或不欲知曉劇情者請勿閱讀。繼續瀏覽即視為接受劇透。原創敘事改寫，非官方劇本。",
  dlc01: "本卷為 DLC「慶安地獄變」後日譚（家光就任後→1651）。含本篇終局之後走向與關鍵人物；A斬／B赦皆可接。未通關本篇或 DLC、或不欲劇透者請勿閱讀。原創敘事改寫，非官方劇本。",
};

let storyState = { data: null, volumeId: "main" };

function renderStoryVolume(volumeId) {
  const body = $("#storyBody");
  const toc = $("#storyToc");
  const meta = $("#storyMeta");
  const bar = $("#storyVolumeBar");
  const blurb = $("#storyVolumeBlurb");
  const spoilerText = $("#storySpoilerText");
  if (!body || !storyState.data) return;

  const story = storyState.data;
  const volumes = Array.isArray(story.volumes) && story.volumes.length
    ? story.volumes
    : [{
        id: "main",
        title: "本篇",
        short_title: "本篇",
        blurb: "",
        chapters: story.chapters || [],
        chapter_count: (story.chapters || []).length,
      }];

  const vol = volumes.find((v) => v.id === volumeId) || volumes[0];
  storyState.volumeId = vol.id;
  const chapters = vol.chapters || [];
  const en = state.lang === "en";
  const volTitle = (v) => (en && (v.short_title_en || v.title_en)) || v.short_title || v.title;
  const chTitle = (c) => (en && c.title_en) || c.title_zh || c.title;
  const chHtml = (c) => (en && c.html_en) || c.html_zh || c.html;

  if (bar) {
    bar.innerHTML = volumes.map((v) =>
      `<button type="button" class="story-volume-btn${v.id === vol.id ? " active" : ""}" data-volume="${esc(v.id)}" role="tab" aria-selected="${v.id === vol.id ? "true" : "false"}">${esc(volTitle(v))}</button>`
    ).join("");
  }
  if (blurb) {
    const blurbText = (en && vol.blurb_en) || vol.blurb;
    if (blurbText) {
      blurb.hidden = false;
      blurb.textContent = blurbText;
    } else {
      blurb.hidden = true;
      blurb.textContent = "";
    }
  }
  if (spoilerText) {
    spoilerText.textContent = en
      ? (STORY_SPOILER_EN[vol.id] || STORY_SPOILER_EN.main)
      : (STORY_SPOILER[vol.id] || STORY_SPOILER.main);
  }

  if (!chapters.length) {
    toc.innerHTML = "";
    body.innerHTML = `<p class="empty-msg">${esc(t("storyEmpty"))}</p>`;
    if (meta) meta.textContent = t("storyNotBuilt");
    return;
  }

  const totalCh = volumes.reduce((n, v) => n + (v.chapter_count || (v.chapters || []).length), 0);
  if (meta) {
    meta.textContent = volumes.length > 1
      ? t("storyMeta", volTitle(vol), chapters.length, totalCh)
      : t("storyChapters", story.chapter_count || chapters.length);
  }

  const tocLabel = vol.id === "dlc01" ? t("storyTocDlc") : t("storyToc");
  toc.innerHTML = `<h3 class="story-toc-title">${esc(tocLabel)}</h3><ol class="story-toc-list">${
    chapters.map((c) => `<li><a href="#${esc(c.id)}">${esc(chTitle(c))}</a></li>`).join("")
  }</ol>`;
  body.innerHTML = chapters.map((c) =>
    `<section class="story-chapter" id="${esc(c.id)}">
      <div class="story-chapter-inner">${chHtml(c)}</div>
      <a class="story-back-toc" href="#storyToc">${esc(t("storyBack"))}</a>
    </section>`
  ).join("");
}

async function loadStory() {
  const body = $("#storyBody");
  const toc = $("#storyToc");
  const meta = $("#storyMeta");
  if (!body) return;
  try {
    const res = await fetch("data/story.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    storyState.data = await res.json();
    renderStoryVolume(storyState.volumeId || "main");
  } catch (err) {
    if (toc) toc.innerHTML = "";
    body.innerHTML = `<p class="empty-msg">${esc(t("storyLoadFail"))}</p>`;
    if (meta) meta.textContent = t("storyLoadFailMeta");
    console.warn("story load failed", err);
  }
}

function renderMeta() {
  const meta = state.data.meta || {};
  const map = {
    guides: ["guides_zh", "guides_en", "guides_ja"],
    videos_hot: ["videos_hot_zh", "videos_hot_en", "videos_hot_ja"],
    videos_new: ["videos_new_zh", "videos_new_en", "videos_new_ja"],
    bahamut: ["bahamut"],
    tweets: ["tweets_zh", "tweets_en", "tweets_ja"],
  };
  $$("[data-meta]").forEach((el) => {
    const times = (map[el.dataset.meta] || []).map((k) => meta[k]).filter(Boolean);
    el.textContent = times.length ? t("lastUpdated", times[0]) : t("notUpdated");
  });
  if (meta._last_run) $("#lastRun").textContent = t("lastScan", meta._last_run);
}

/* ---------- search ---------- */
function localSearch(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return;
  const words = q.split(/\s+/);
  const m = (item, keys) => {
    const hay = keys.map((k) => String(item[k] || "")).join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  };
  const byDate = (a, b) => String(b.found_date || "").localeCompare(String(a.found_date || ""));
  const guides = guidesPool()
    .filter((g) => m(g, ["title", "snippet", "source", "category", "category_zh", "found_date"])).sort(byDate).slice(0, 60);
  const hot = [...(state.data.videos_hot_zh || []), ...(state.data.videos_hot_en || []), ...(state.data.videos_hot_ja || [])]
    .filter((v) => m(v, ["title", "channel", "lang"])).slice(0, 20);
  const fresh = [...(state.data.videos_new_zh || []), ...(state.data.videos_new_en || []), ...(state.data.videos_new_ja || [])]
    .filter((v) => m(v, ["title", "channel", "lang"])).slice(0, 20);
  const baha = (state.data.bahamut || [])
    .filter((b) => m(b, ["title", "snippet", "author", "source"])).slice(0, 20);
  const tweets = [...(state.data.tweets_zh || []), ...(state.data.tweets_en || []), ...(state.data.tweets_ja || [])]
    .filter((t) => m(t, ["text", "author", "author_name"]))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 20);
  return { guides, hot, new: fresh, bahamut: baha, tweets, total: guides.length + hot.length + fresh.length + baha.length + tweets.length };
}

async function doSearch(q) {
  q = q.trim();
  if (!q) return;
  const r = localSearch(q);
  $("#searchTitle").textContent = t("searchResults", q, r.total);
  let html = "";
  if (r.guides.length) html += `<h3 class="group-title">${esc(t("grpGuides", r.guides.length))}</h3><div class="card-grid">${r.guides.map(guideCard).join("")}</div>`;
  if (r.hot.length) html += `<h3 class="group-title">${esc(t("grpHot", r.hot.length))}</h3><div class="video-grid">${r.hot.map((v) => videoCard(v)).join("")}</div>`;
  if (r.new.length) html += `<h3 class="group-title">${esc(t("grpNew", r.new.length))}</h3><div class="video-grid">${r.new.map((v) => videoCard(v)).join("")}</div>`;
  if (r.bahamut.length) html += `<h3 class="group-title">${esc(t("grpBahamut", r.bahamut.length))}</h3><div class="thread-list">${r.bahamut.map((b) => `
    <div class="thread-item"><div class="thread-body">
      <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
      <div class="thread-sub"><span>👤 ${esc(b.author) || esc(t("anonymous"))}</span><span>🕒 ${esc(b.time)}</span></div>
    </div></div>`).join("")}</div>`;
  if (r.tweets.length) html += `<h3 class="group-title">${esc(t("grpTweets", r.tweets.length))}</h3><div class="tweet-list">${r.tweets.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openOnX"))}">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("")}</div>`;
  $("#searchResults").innerHTML = html || `<p class="no-result">${esc(t("noResult", q))}</p>`;
  switchView("search");
}

function switchView(name) {
  if (name !== "search") state.activeTab = name;
  $$(".view").forEach((el) => el.classList.add("hidden"));
  $(`#view-${name}`).classList.remove("hidden");
  $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  scrollToContent();
}

// 頁首有 100svh 的 hero，切 tab 若捲回 top:0 會整個飛回主視覺。
// 改成：已經捲過 hero 就對齊內容起點（吸頂 tab 列剛好貼在最上面），還在 hero 裡就不動。
function scrollToContent() {
  const hero = document.getElementById("hero");
  if (!hero) { window.scrollTo({ top: 0 }); return; }
  const top = hero.offsetHeight;
  if (window.scrollY > top) window.scrollTo({ top });
}

/* ---------- 攻略錦集 ---------- */
function renderFaq() {
  const listEl = $("#faqList");
  if (!listEl || !state.data) return;
  const items = ((state.data.faq || {}).items || [])
    .slice().sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.id).localeCompare(String(a.id)));
  $("#faqMeta").textContent = items.length ? t("faqMeta", items.length, items[0].date) : "";
  const cats = ["", ...FAQ_CATEGORIES.filter((c) => items.some((i) => i.category === c))];
  $("#faqCats").innerHTML = cats.map((c) =>
    `<button class="pill${state.faqCat === c ? " active" : ""}" data-faq-cat="${esc(c)}">${esc(c ? faqCatLabel(c) : t("faqAll"))}</button>`).join("");
  const q = state.faqText.trim().toLowerCase();
  const list = items.filter((i) =>
    (!state.faqCat || i.category === state.faqCat) &&
    (!q || `${i.question} ${i.answer} ${i.question_en || ""} ${i.answer_en || ""}`.toLowerCase().includes(q)));
  if (!list.length) { listEl.innerHTML = `<p class="empty-msg">${esc(t("faqEmpty"))}</p>`; return; }
  let html = "";
  for (const cat of FAQ_CATEGORIES) {
    const group = list.filter((i) => i.category === cat);
    if (!group.length) continue;
    html += `<h3 class="group-title">${esc(faqCatLabel(cat))}（${group.length}）</h3>` + group.map((i) => `
      <article class="faq-item">
        <h4 class="faq-q">${esc(state.lang === "en" && i.question_en ? i.question_en : i.question)}</h4>
        <p class="faq-a">${esc(state.lang === "en" && i.answer_en ? i.answer_en : i.answer)}</p>
        <div class="faq-foot"><span>${esc(i.date)}</span>${(i.sources || []).map((src) =>
          `<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title || t("faqSource"))}</a>`).join("")}</div>
      </article>`).join("");
  }
  listEl.innerHTML = html;
}

function applyStaticI18n() {
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $$("[data-site-lang]").forEach((btn) => btn.classList.toggle("active", btn.dataset.siteLang === state.lang));
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant";
}
function renderAll() {
  if (!state.data) return;
  renderGuides(); renderVideos(); renderBahamut(); renderTweets(); renderFaq(); renderMeta();
  if (storyState.data) renderStoryVolume(storyState.volumeId || "main");
}
function setLang(lang) {
  state.lang = lang === "en" ? "en" : "zh";
  localStorage.setItem("nioh3-lang", state.lang);
  applyStaticI18n(); renderAll();
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  state.data = await (await fetch("data/site.json")).json();
  applyStaticI18n(); renderAll();
  loadStory();

  $$(".tab").forEach((t) => t.addEventListener("click", () => switchView(t.dataset.tab)));
  $$("[data-site-lang]").forEach((btn) => btn.addEventListener("click", () => setLang(btn.dataset.siteLang)));
  $$(".cta-card").forEach((card) => card.addEventListener("click", () => { switchView(card.dataset.tab); document.getElementById("tabs")?.scrollIntoView({ behavior: "smooth" }); }));
  $("#faqKeyword")?.addEventListener("input", (e) => { state.faqText = e.target.value; renderFaq(); });

  document.addEventListener("click", (e) => {
    const volBtn = e.target.closest(".story-volume-btn");
    if (volBtn) {
      renderStoryVolume(volBtn.dataset.volume);
      const tocEl = $("#storyToc");
      if (tocEl) tocEl.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const chip = e.target.closest(".chip");
    if (chip) { state.guideCategory = chip.dataset.cat; renderGuides(); return; }
    const faqPill = e.target.closest("[data-faq-cat]");
    if (faqPill) { state.faqCat = faqPill.dataset.faqCat; renderFaq(); return; }
    const pill = e.target.closest(".pill");
    if (pill && pill.closest(".pill-group")?.dataset.langFor) {
      pill.closest(".pill-group").querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state[`${pill.closest(".pill-group").dataset.langFor}Lang`] = pill.dataset.lang;
      renderGuides(); renderVideos(); renderTweets();
    }
  });

  $("#guideKeyword").addEventListener("input", (e) => { state.guideKeyword = e.target.value; renderGuides(); });
  $("#guideSource").addEventListener("change", (e) => { state.guideSource = e.target.value; renderGuides(); });
  $("#guideSort").addEventListener("change", (e) => { state.guideSort = e.target.value; renderGuides(); });
  $("#hotQualityOnly").addEventListener("change", (e) => { state.hotQualityOnly = e.target.checked; renderVideos(); });
  $("#newQualityOnly").addEventListener("change", (e) => { state.newQualityOnly = e.target.checked; renderVideos(); });

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".guide-card[data-guide-id]");
    if (card) {
      const g = guidesPool().find((x) => x.id === card.dataset.guideId);
      if (g) openGuideDrawer(g);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGuideDrawer();
    if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("guide-card")) {
      e.preventDefault();
      const g = guidesPool().find((x) => x.id === e.target.dataset.guideId);
      if (g) openGuideDrawer(g);
    }
  });
  $("#drawerClose").addEventListener("click", closeGuideDrawer);
  $("#guideDrawerBackdrop").addEventListener("click", closeGuideDrawer);

  const heroVideo = document.getElementById("heroVideo");
  if (heroVideo && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  }

  $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); doSearch($("#searchInput").value); });
  $("#clearSearch").addEventListener("click", () => { $("#searchInput").value = ""; switchView(state.activeTab); });

  switchView(state.activeTab);
});
