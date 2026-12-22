# -*- coding: utf-8 -*-
"""Ghép các khối trong nguon/ thành index.html (dán lên web) và preview.html (xem thử).
Sửa nội dung thì sửa file trong nguon/, rồi chạy: python build.py"""
import io, os, re, sys, glob
H = os.path.dirname(os.path.abspath(__file__)); VER = 1
rd = lambda f: io.open(os.path.join(H, f), encoding='utf-8').read()
def wr(f, t): io.open(os.path.join(H, f), 'w', encoding='utf-8', newline='\n').write(t)
parts = ''.join(io.open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(H, 'nguon', '*.html'))))
# Tiêu đề: bọc từng chữ để CSS cho nổi lên nối tiếp
def words(m):
    n = [-1]
    def w(x): n[0] += 1; return f'<span class="mbjct-w" style="--i:{n[0]}">{x.group(0)}</span>'
    return m.group(1) + ''.join(s if s.startswith('<') else re.sub(r'\S+', w, s) for s in re.split(r'(<[^>]+>)', m.group(2))) + '</h2>'
parts = re.sub(r'(<h2[^>]*>)(.*?)</h2>', words, parts, flags=re.S)
html = ('[ux_html]\n<div class="mbjct" data-status="live" id="mbjct-top"><link rel="stylesheet" href="/wp-content/themes/mbj/custom-css/uu-dai-299k-v2.css?v=%d" />'
        '<style>#mbj-fc-wrap,#mbj-gift-btn,#mbj-mb-bar{display:none!important}.mbjct-dock{display:none}</style>\n' % VER
        + parts.rstrip('\n') + '<script src="/wp-content/themes/mbj/custom-js/uu-dai-299k-v2.js?v=%d" defer></script></div>\n' % VER)
wr('index.html', html)
# Bản xem thử, chạy qua wpautop để giống WordPress
sys.path.insert(0, os.path.join(H, '..', '..', 'landing-can-tho'))
from wpautop import wpautop
b = wpautop(html.replace('[ux_html]\n', ''))
b = re.sub(r'/wp-content/themes/mbj/custom-(css|js)/(uu-dai-299k-v2\.\w+)\?v=\d+', r'\2', b)
for a in os.listdir(os.path.join(H, 'anh')): b = b.replace('https://phongkhammbj.com/wp-content/uploads/2026/12/' + a, 'anh/' + a)
wr('preview.html', '<!doctype html><html lang="vi"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>MBJ Bình Dương 299K, xem thử</title>'
   '<style>@font-face{font-family:"SVN Gilroy";font-weight:400;src:url(font-xem-thu/SVN-Gilroy-Regular.woff2)}@font-face{font-family:"SVN Gilroy";font-weight:700;src:url(font-xem-thu/SVN-Gilroy-Bold.woff2)}*{box-sizing:border-box}body{margin:0}img{max-width:100%;height:auto;vertical-align:middle}</style></head><body>' + b + '</body></html>')
print('ok', len(html))
