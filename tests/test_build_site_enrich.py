"""enrich() 單元測試：guides_all 正規化、category_stats、影片 labels。"""
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from build_site import enrich, video_labels  # noqa: E402

TODAY = date(2026, 12, 18)


def sample():
    return {
        "guides_zh": [
            {"id": "a", "title": "Boss 打法", "category": "boss", "lang": "zh",
             "found_date": "2026-12-17", "source": "x.com"},
            {"id": "b", "title": "舊配裝", "category": "build", "lang": "zh",
             "found_date": "2026-08-23", "source": "y.com"},
        ],
        "guides_en": [
            {"id": "c", "title": "Collectibles", "category": "collect",
             "found_date": "2026-11-18", "source": "z.com"},
        ],
        "guides_ja": [],
        "videos_hot_zh": [{"title": "仁王3 Boss 無傷教學"}],
        "videos_new_en": [{"title": "Beginner walkthrough guide"}],
        "meta": {},
    }


def test_guides_all_merged_and_sorted():
    m = enrich(sample(), today=TODAY)
    assert [g["id"] for g in m["guides_all"]] == ["a", "c", "b"]  # found_date 新到舊
    a, c, b = m["guides_all"]
    assert a["category_zh"] == "Boss 攻略" and a["found_days_ago"] == 1 and a["is_new"]
    assert c["lang"] == "en" and c["found_days_ago"] == 30 and c["is_new"]  # 30 天內含邊界
    assert b["found_days_ago"] > 30 and not b["is_new"]


def test_category_stats_per_lang():
    m = enrich(sample(), today=TODAY)
    assert {s["category"]: s["count"] for s in m["category_stats"]["zh"]} == {"boss": 1, "build": 1}
    assert m["category_stats"]["en"][0]["category_zh"] == "收集要素"
    assert m["category_stats"]["ja"] == []


def test_video_labels():
    m = enrich(sample(), today=TODAY)
    assert set(m["videos_hot_zh"][0]["labels"]) >= {"Boss教學", "無傷", "教學"}
    assert set(m["videos_new_en"][0]["labels"]) >= {"新手", "全流程", "教學"}
    assert video_labels("隨便聊聊") == []
    assert video_labels(None) == []


def test_bad_found_date():
    m = enrich({"guides_zh": [{"id": "x", "category": "weird", "found_date": "n/a"}]},
               today=TODAY)
    g = m["guides_all"][0]
    assert g["found_days_ago"] is None and not g["is_new"]
    assert g["category_zh"] == "weird"  # 未知分類原樣保留
