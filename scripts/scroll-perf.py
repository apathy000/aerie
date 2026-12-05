"""Measure scroll frame intervals in a running production build with Playwright."""

import argparse
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROUTES = ("/", "/services", "/process", "/projects")
WIDTH, HEIGHT = 1440, 900


def measure(browser, url, route):
    page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT})
    try:
        page.goto(url + route, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        session = page.context.new_cdp_session(page)
        session.send("Emulation.setCPUThrottlingRate", {"rate": 4})
        page.wait_for_timeout(500)
        page.mouse.move(WIDTH - 100, HEIGHT // 2)
        page.evaluate("""() => {
            const capture = window.scrollPerf = {deltas: [], frame: 0};
            let last;
            function tick(now) {
                if (last !== undefined) capture.deltas.push(now - last);
                last = now;
                capture.frame = requestAnimationFrame(tick);
            }
            capture.frame = requestAnimationFrame(tick);
        }""")
        for _ in range(250):
            if page.evaluate("scrollY + innerHeight >= document.documentElement.scrollHeight - 2"):
                break
            page.mouse.wheel(0, 300)
            page.wait_for_timeout(50)
        else:
            raise RuntimeError(f"Did not reach the bottom of {route}")
        result = page.evaluate("""() => {
            cancelAnimationFrame(window.scrollPerf.frame);
            return {deltas: window.scrollPerf.deltas, height: document.documentElement.scrollHeight};
        }""")
        deltas = result["deltas"]
        return {
            "route": route,
            "height_px": result["height"],
            "viewports": round(result["height"] / HEIGHT, 2),
            "frames": len(deltas),
            "over_33_ms": sum(delta > 33 for delta in deltas),
            "over_50_ms": sum(delta > 50 for delta in deltas),
            "worst_ms": round(max(deltas, default=0), 1),
        }
    finally:
        page.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://localhost:3000")
    parser.add_argument("--output", type=Path, help="Save results as JSON")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE")
        )
        results = [measure(browser, args.url.rstrip("/"), route) for route in ROUTES]
        browser.close()
    print(f'{"Route":<12} {"Viewports":>9} {"Frames":>7} {">33 ms":>7} {">50 ms":>7} {"Worst ms":>9}')
    for row in results:
        print(f'{row["route"]:<12} {row["viewports"]:9.2f} {row["frames"]:7} '
              f'{row["over_33_ms"]:7} {row["over_50_ms"]:7} {row["worst_ms"]:9.1f}')
    if args.output:
        args.output.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
