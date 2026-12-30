# /// script
# requires-python = ">=3.10"
# dependencies = ["beautifulsoup4>=4.12", "requests>=2.32", "urllib3>=2"]
# ///
"""Run with uv run missing_images.py [--posts-only] [--output missing.csv]."""

import argparse
import csv
import sys
from contextlib import nullcontext
from xml.etree import ElementTree

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

SITE = "https://www.playfulpython.com/"


def fetch(session, url):
    response = session.get(url, timeout=20)
    response.raise_for_status()
    return response.content


def inspect_html(html):
    soup = BeautifulSoup(html, "html.parser", from_encoding="utf-8")
    article = soup.select_one("main article.review-article")
    if not article:
        raise ValueError("Unexpected page layout")
    heading = article.find("h1") or soup.title
    title = heading.get_text(" ", strip=True) if heading else ""
    cover = article.select_one("figure.review-cover img[src]")
    return title, bool(cover and cover["src"].strip())


def audit(session, output, kinds):
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow(["Type", "Title", "URL"])
    seen = set()
    missing = errors = 0
    for kind in kinds:
        sitemap = SITE + f"sitemap-{kind}s.xml"
        try:
            root = ElementTree.fromstring(fetch(session, sitemap))
            entries = root.findall("{*}url")
            if not entries:
                raise ValueError("No URLs in sitemap")
        except (requests.RequestException, ElementTree.ParseError, ValueError) as exc:
            print(sitemap, exc, file=sys.stderr)
            errors += 1
            continue

        for entry in entries:
            url = entry.findtext("{*}loc")
            if not url or not url.startswith(SITE) or url == SITE or url in seen:
                continue
            seen.add(url)
            try:
                title, has_cover = inspect_html(fetch(session, url))
            except (requests.RequestException, ValueError) as exc:
                print(url, exc, file=sys.stderr)
                errors += 1
                continue
            if has_cover:
                continue
            # Some Ghost templates deliberately hide an assigned feature image.
            if entry.find("{*}image") is not None:
                print("Sitemap image but no visible cover:", url, file=sys.stderr)
                continue
            writer.writerow([kind, title, url])
            missing += 1

    print(f"{len(seen)} URLs attempted, {missing} missing images, {errors} errors",
          file=sys.stderr)
    return int(bool(errors))


def main():
    parser = argparse.ArgumentParser(description="Find missing Playful Python feature images.")
    parser.add_argument("--posts-only", action="store_true", help="Skip standalone pages")
    parser.add_argument("-o", "--output", help="UTF-8 CSV file (default stdout)")
    args = parser.parse_args()
    if not args.output:
        sys.stdout.reconfigure(encoding="utf-8")
    kinds = ["post"] if args.posts_only else ["post", "page"]
    destination = (open(args.output, "w", encoding="utf-8-sig", newline="")
                   if args.output else nullcontext(sys.stdout))
    with requests.Session() as session, destination as output:
        session.headers["User-Agent"] = "Mozilla/5.0 (compatible; PlayfulPythonImageAudit/1.0)"
        retries = Retry(total=2, backoff_factor=1, status_forcelist=[429, 502, 503, 504])
        session.mount("https://", HTTPAdapter(max_retries=retries))
        return audit(session, output, kinds)


if __name__ == "__main__":
    raise SystemExit(main())
