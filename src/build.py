"""index.src.html + data.js + files.js + ui.js -> ../docs (웹앱)"""
import base64, json, pathlib
S = pathlib.Path(__file__).parent; O = S.parent / "docs"
R = lambda n: (S / n).read_text(encoding="utf-8")
app = R("data.js") + R("files.js") + R("ui.js"); assert "</script" not in app
B = lambda n: base64.b64encode((S / "fonts" / n).read_bytes()).decode()
font = "/* NanumSquareRound, Copyright (c) NAVER Corp., SIL Open Font License 1.1 */\n" + "".join(
    f'@font-face{{font-family:NSR;font-weight:{w};src:url(data:font/woff2;base64,{B(f"NanumSquareRoundOTF{n}.woff2")}) format("woff2")}}\n' for n, w in (("R", 400), ("B", 700), ("EB", 800)))
page = "".join(l for l in R("index.src.html").splitlines(True) if 'name="claude:search"' not in l)
page = page.replace("/*FONT*/", font).replace("/*SEED*/", "[]").replace("/*APP*/", app).replace('data-build="web"', 'data-build="pc" data-edition="share"')
page = page.replace("<style>", """<meta name="description" content="논문을 읽은 시간과 배운 것을 적고, 원본 파일까지 정리하는 플래너">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<style>""", 1)
(O / "index.html").write_text(page, encoding="utf-8", newline="\n")
(O / "manifest.webmanifest").write_text(json.dumps({"name": "논문 플래너", "short_name": "논문 플래너", "lang": "ko", "start_url": "./", "scope": "./", "display": "standalone", "background_color": "#ffffff", "theme_color": "#ffffff", "icons": [{"src": f"icon-{n}.png", "sizes": f"{n}x{n}", "type": "image/png"} for n in (192, 512)]}, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")
