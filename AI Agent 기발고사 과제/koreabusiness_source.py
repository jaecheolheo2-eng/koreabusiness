# -*- coding: utf-8 -*-
"""
koreabusiness.dothome.co.kr 프로젝트 소스 코드 분석 및 검증 스크립트
- 대상 프로젝트: C:\\Users\\pc1\\Desktop\\홈페이지20261128
- 라이브 URL: https://koreabusiness.dothome.co.kr/
- 작성 도구: Cursor AI
"""

import os
import re
import urllib.request
from pathlib import Path

BASE_DIR = Path(r"C:\Users\pc1\Desktop\홈페이지20261128")
LIVE_URL = "https://koreabusiness.dothome.co.kr/"

WEB_FILES = [
    "index.html",
    "ko.html",
    "english-summary.html",
    "agent-service.html",
    "zh.html",
    "ja.html",
    "payroll.html",
    "styles.css",
    "zh.css",
    "payroll.css",
    "script.js",
    "floating-utils.js",
    "global-korea-map-bg.svg",
    "global-trade-korea.svg",
    "sitemap.xml",
    "robots.txt",
]


def summarize_project_files(base_dir: Path = BASE_DIR):
    """웹사이트 소스 파일 목록, 줄 수, 파일 크기를 요약합니다."""
    print("=" * 70)
    print("1. koreabusiness.dothome.co.kr 프로젝트 소스 파일 현황")
    print("=" * 70)
    total_lines = 0
    total_bytes = 0

    for filename in WEB_FILES:
        path = base_dir / filename
        if not path.exists():
            print(f"[MISSING] {filename}")
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        lines = text.count("\n") + 1
        size = path.stat().st_size
        total_lines += lines
        total_bytes += size
        print(f" - {filename:<28} | {lines:>5} lines | {size:>7,} bytes")

    print("-" * 70)
    print(f" 합계: {len(WEB_FILES)}개 파일 | {total_lines:,} lines | {total_bytes:,} bytes")


def inspect_multilingual_pages(base_dir: Path = BASE_DIR):
    """각 HTML 페이지의 언어 속성(lang), 제목(title), Google Tag, 공통 유틸 포함 여부를 점검합니다."""
    print("\n" + "=" * 70)
    print("2. 다국어 HTML 페이지 구성 점검")
    print("=" * 70)
    html_files = [f for f in WEB_FILES if f.endswith(".html")]

    for filename in html_files:
        path = base_dir / filename
        if not path.exists():
            continue
        content = path.read_text(encoding="utf-8", errors="replace")
        lang_match = re.search(r'<html[^>]*lang="([^"]+)"', content, re.IGNORECASE)
        title_match = re.search(r"<title>(.*?)</title>", content, re.IGNORECASE | re.DOTALL)
        lang = lang_match.group(1) if lang_match else "unknown"
        title = title_match.group(1).strip() if title_match else "(no title)"
        has_gtag = "AW-955373255" in content
        has_floating = "floating-utils.js" in content
        print(f" - {filename:<22} | lang={lang:<5} | gtag={has_gtag} | floating-utils={has_floating}")
        print(f"   title: {title}")


def check_live_site(url: str = LIVE_URL):
    """배포된 라이브 웹사이트 응답 상태를 확인합니다."""
    print("\n" + "=" * 70)
    print("3. 라이브 웹사이트 접속 상태 확인")
    print("=" * 70)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=10) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            print(f" URL    : {url}")
            print(f" Status : {resp.status}")
            print(f" Length : {len(body):,} chars")
    except Exception as exc:
        print(f" 접속 확인 실패: {exc}")


if __name__ == "__main__":
    summarize_project_files()
    inspect_multilingual_pages()
    check_live_site()
