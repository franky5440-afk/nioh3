const CAT_LABELS = {
  boss: "Boss 攻略", build: "配裝 Build", weapon: "武器流派", beginner: "新手入門",
  walkthrough: "流程任務", collect: "收集要素", trophy: "白金成就", news: "情報更新", general: "綜合",
};

const state = { data: null, guidesLang: "zh", hotLang: "zh", newLang: "zh", tweetsLang: "zh", guideCategory: "all", guideKeyword: "", guideSource: "all", guideSort: "found", hotQualityOnly: false, newQualityOnly: false, activeTab: "guides" };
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
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, "") + " 萬觀看";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K 觀看";
  return n + " 觀看";
}

const EXT_ICON = '<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>';

const LANG_LABELS = { zh: "中文", en: "English", ja: "日本語" };

function foundLabel(g) {
  if (typeof g.found_days_ago !== "number") return g.found_date ? `${esc(g.found_date)} 新增` : "";
  if (g.found_days_ago === 0) return "今天新增";
  return `${g.found_days_ago} 天前新增`;
}

function guideCard(g) {
  return `<article class="guide-card" data-guide-id="${esc(g.id)}" tabindex="0" role="button" aria-label="查看攻略摘要：${esc(g.title)}">
    <h4>${esc(g.title)}</h4>
    <p class="snippet">${esc(g.snippet)}</p>
    <div class="card-foot">
      <span class="tag gold">${esc(g.category_zh || CAT_LABELS[g.category] || g.category || "綜合")}</span>
      ${g.is_new ? '<span class="tag new-tag">新</span>' : ""}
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
      ${(v.labels || []).length ? `<div class="video-labels">${v.labels.map((l) => `<span class="tag gold">${esc(l)}</span>`).join("")}</div>` : ""}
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
  sel.innerHTML = `<option value="all">全部來源</option>` +
    top.map(([src, n]) => `<option value="${esc(src)}"${state.guideSource === src ? " selected" : ""}>${esc(src)} (${n})</option>`).join("");
}

function renderGuides() {
  const pool = guidesPool().filter((g) => g.lang === state.guidesLang);
  const counts = {};
  for (const g of pool) counts[g.category] = (counts[g.category] || 0) + 1;
  const cats = ["all", ...Object.keys(CAT_LABELS)];

  $("#guideChips").innerHTML = cats
    .filter((c) => c === "all" || counts[c])
    .map((c) => `<button class="chip ${state.guideCategory === c ? "active" : ""}" data-cat="${c}">${c === "all" ? "全部" : CAT_LABELS[c]} (${c === "all" ? pool.length : counts[c]})</button>`)
    .join("");

  renderGuideSources();
  const list = filterGuides();
  const countEl = $("#guideCount");
  if (countEl) countEl.textContent = `顯示 ${list.length} / ${pool.length} 篇`;
  $("#guideSections").innerHTML = list.length === 0
    ? '<p class="empty-msg">沒有符合條件的攻略，換個關鍵字或分類試試。</p>'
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
    ["分類", g.category_zh || CAT_LABELS[g.category] || g.category],
    ["來源", g.source],
    ["語言", LANG_LABELS[g.lang] || g.lang],
    ["新增日", g.found_date ? `${g.found_date}${foundLabel(g) ? `（${foundLabel(g)}）` : ""}` : ""],
  ].filter(([, v]) => v);
  const rel = relatedVideos(g);
  $("#drawerBody").innerHTML = `
    <h3 class="drawer-title" id="drawerTitle">${esc(g.title)}</h3>
    ${g.snippet ? `<p class="drawer-snippet">${esc(g.snippet)}</p>` : ""}
    <dl class="drawer-rows">
      ${rows.map(([k, v]) => `<div class="drawer-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    ${rel.length ? `<h4 class="drawer-subtitle">相關影片</h4>
      <ul class="drawer-videos">${rel.map((v) => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a>${(v.labels || []).length ? ` ${v.labels.map((l) => `<span class="tag gold">${esc(l)}</span>`).join(" ")}` : ""}</li>`).join("")}</ul>` : ""}
    <a class="drawer-link" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">去原站看完整攻略 ${EXT_ICON}</a>`;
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
  $("#hotGrid").innerHTML = hot.length ? hot.map((v, i) => videoCard(v, i + 1)).join("") : '<p class="empty-msg">沒有符合條件的影片。</p>';
  $("#newGrid").innerHTML = fresh.length ? fresh.map((v) => videoCard(v)).join("") : '<p class="empty-msg">沒有符合條件的影片。</p>';
}

function renderBahamut() {
  const items = state.data.bahamut || [];
  $("#bahaList").innerHTML = items.length ? items.map((b, i) => `
    <div class="thread-item">
      <span class="thread-num">${i + 1}</span>
      <div class="thread-body">
        <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
        <div class="thread-sub"><span>👤 ${esc(b.author) || "匿名"}</span><span>🕒 ${esc(b.time)}</span></div>
      </div>
      ${b.replies ? `<span class="reply-badge">回應 ${esc(b.replies)}</span>` : ""}
    </div>`).join("") : '<p class="empty-msg">尚無資料。</p>';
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
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="在 X 開啟">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("") : '<p class="empty-msg">尚無資料。</p>';
}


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

  if (bar) {
    bar.innerHTML = volumes.map((v) =>
      `<button type="button" class="story-volume-btn${v.id === vol.id ? " active" : ""}" data-volume="${esc(v.id)}" role="tab" aria-selected="${v.id === vol.id ? "true" : "false"}">${esc(v.short_title || v.title)}</button>`
    ).join("");
  }
  if (blurb) {
    if (vol.blurb) {
      blurb.hidden = false;
      blurb.textContent = vol.blurb;
    } else {
      blurb.hidden = true;
      blurb.textContent = "";
    }
  }
  if (spoilerText) {
    spoilerText.textContent = STORY_SPOILER[vol.id] || STORY_SPOILER.main;
  }

  if (!chapters.length) {
    toc.innerHTML = "";
    body.innerHTML = '<p class="empty-msg">尚無劇情小說內容，請稍後再試或等待下次建置。</p>';
    if (meta) meta.textContent = "尚未建置";
    return;
  }

  const totalCh = volumes.reduce((n, v) => n + (v.chapter_count || (v.chapters || []).length), 0);
  if (meta) {
    meta.textContent = volumes.length > 1
      ? `${vol.short_title || vol.title}｜${chapters.length} 章（全站 ${totalCh} 章）`
      : `${story.chapter_count || chapters.length} 章`;
  }

  const tocLabel = vol.id === "dlc01" ? "DLC01 章回目錄（請先讀導讀）" : "章回目錄";
  toc.innerHTML = `<h3 class="story-toc-title">${tocLabel}</h3><ol class="story-toc-list">${
    chapters.map((c) => `<li><a href="#${esc(c.id)}">${esc(c.title)}</a></li>`).join("")
  }</ol>`;
  body.innerHTML = chapters.map((c) =>
    `<section class="story-chapter" id="${esc(c.id)}">
      <div class="story-chapter-inner">${c.html}</div>
      <a class="story-back-toc" href="#storyToc">↑ 回目錄</a>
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
    body.innerHTML = '<p class="empty-msg">劇情小說載入失敗，請重新整理頁面後再試。</p>';
    if (meta) meta.textContent = "載入失敗";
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
    el.textContent = times.length ? `最後更新：${times[0]}` : "尚未更新";
  });
  if (meta._last_run) $("#lastRun").textContent = `上次完整掃描：${meta._last_run}`;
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
  $("#searchTitle").textContent = `「${q}」搜尋結果：共 ${r.total} 筆`;
  let html = "";
  if (r.guides.length) html += `<h3 class="group-title">文字 / 圖文攻略（${r.guides.length}）</h3><div class="card-grid">${r.guides.map(guideCard).join("")}</div>`;
  if (r.hot.length) html += `<h3 class="group-title">熱門影片（${r.hot.length}）</h3><div class="video-grid">${r.hot.map((v) => videoCard(v)).join("")}</div>`;
  if (r.new.length) html += `<h3 class="group-title">最新影片（${r.new.length}）</h3><div class="video-grid">${r.new.map((v) => videoCard(v)).join("")}</div>`;
  if (r.bahamut.length) html += `<h3 class="group-title">巴哈討論（${r.bahamut.length}）</h3><div class="thread-list">${r.bahamut.map((b) => `
    <div class="thread-item"><div class="thread-body">
      <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
      <div class="thread-sub"><span>👤 ${esc(b.author) || "匿名"}</span><span>🕒 ${esc(b.time)}</span></div>
    </div></div>`).join("")}</div>`;
  if (r.tweets.length) html += `<h3 class="group-title">X 推文（${r.tweets.length}）</h3><div class="tweet-list">${r.tweets.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="在 X 開啟">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("")}</div>`;
  $("#searchResults").innerHTML = html || `<p class="no-result">找不到符合「${esc(q)}」的內容。</p>`;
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

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  state.data = await (await fetch("data/site.json")).json();
  renderGuides(); renderVideos(); renderBahamut(); renderTweets(); renderMeta();
  loadStory();

  $$(".tab").forEach((t) => t.addEventListener("click", () => switchView(t.dataset.tab)));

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
    const pill = e.target.closest(".pill");
    if (pill) {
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
