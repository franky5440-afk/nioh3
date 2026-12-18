"""SEO 基礎包測試：預渲染 escape/上限、robots/sitemap/llms 格式。"""
import sys
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from build_site import llms_txt, prerender_guides_html, robots_txt, sitemap_xml  # noqa: E402


def guide(i, lang="zh", **kw):
    g = {"title": f"攻略 {i}", "url": f"https://example.com/{i}",
         "snippet": "摘要" * 60, "category": "boss", "category_zh": "Boss 攻略",
         "lang": lang}
    g.update(kw)
    return g


def test_prerender_zh_only_limit_and_truncate():
    guides = [guide(i) for i in range(60)] + [guide(99, lang="en")]
    out = prerender_guides_html(guides)
    assert out.count("<li>") == 50
    assert "攻略 99" not in out
    assert "…" in out and "摘要" * 41 not in out  # 摘要截斷約 80 字
    assert "Boss 攻略" in out


def test_prerender_escapes_external_text_and_bad_urls():
    guides = [
        guide(1, title='<script>alert("x")</script>',
              url='https://example.com/?a="b"', snippet="<b>摘要</b>"),
        guide(2, title="壞連結", url="javascript:alert(1)"),
    ]
    out = prerender_guides_html(guides)
    assert "<script>" not in out and "&lt;script&gt;" in out
    assert "<b>摘要</b>" not in out
    assert "javascript:" not in out and "壞連結" not in out
    assert 'href="https://example.com/?a=&quot;b&quot;"' in out


def test_robots_sitemap_llms():
    assert robots_txt() == (
        "User-agent: *\nAllow: /\n"
        "Sitemap: https://franky5440-afk.github.io/nioh3/sitemap.xml\n"
    )
    root = ET.fromstring(sitemap_xml(today=date(2026, 12, 18)))
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    assert root.findtext(".//sm:loc", namespaces=ns) == \
        "https://franky5440-afk.github.io/nioh3/"
    assert root.findtext(".//sm:lastmod", namespaces=ns) == "2026-12-18"
    llms = llms_txt()
    for kw in ("仁王3 攻略武庫", "Boss", "配裝", "武器", "收集", "獎盃",
               "流程", "新手", "巴哈", "推文", "劇情小說", "每日"):
        assert kw in llms
