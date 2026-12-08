"""SDSしらべ（https://sds-shirabe.pages.dev/）の画面を、サンプルのSDS（架空の製品）を読ませた状態で撮り、
public/products/ に保存する。製品の見た目を変えたら撮り直す。

使い方: py -3.11 scripts/shoot_sds.py [URL]
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "https://sds-shirabe.pages.dev/"
OUT = Path(__file__).resolve().parent.parent / "public" / "products"
OUT.mkdir(parents=True, exist_ok=True)
W = 1040  # 2倍で横2080px（ほかの製品の画像とそろえる）

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": 900}, device_scale_factor=2)
    pg.goto(URL)
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_selector("text=物質と照合します")
    pg.click("text=サンプルのSDSで試す")
    pg.wait_for_function("document.querySelectorAll('article.card').length >= 2", timeout=60000)

    def shoot(name: str, top_selector: str):
        el = pg.locator(top_selector).first
        el.scroll_into_view_if_needed()
        box = el.bounding_box()
        top = max(0, box["y"] + pg.evaluate("window.scrollY") - 16)
        pg.evaluate(f"window.scrollTo(0, {top})")
        pg.wait_for_timeout(300)
        dest = OUT / f"{name}.png"
        pg.screenshot(path=str(dest), clip={"x": 0, "y": 0, "width": W, "height": W * 10 / 16})
        print("保存:", dest)

    # 1. 成分ごとの照合結果（ラッカーうすめ液のカード）
    shoot("sds-shirabe-result", "article.card:has-text('ラッカーうすめ液')")
    # 2. 職場でやること
    pg.click("nav >> text=職場でやること")
    pg.wait_for_selector("ol.todos")
    shoot("sds-shirabe-todos", "main h2")
    b.close()
