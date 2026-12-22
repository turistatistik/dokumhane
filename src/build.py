"""Kaynak dosyaları tek HTML'de birleştirir: python3 src/build.py"""
from pathlib import Path

src = Path(__file__).resolve().parent
read = lambda n: (src / n).read_text(encoding='utf-8')
JS = ('data.js', 'art.js', 'extra.js', 'book.js', 'book2.js', 'shops.js', 'map.js', 'game.js')
html = ('<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>Dökümhane</title><style>' + read('style.css') + '</style></head><body><header id="top"></header><main id="main"></main>'
        '<script>(()=>{"use strict";\n' + ''.join(read(n) for n in JS) + '})()</script></body></html>\n')
(src.parent / 'Dokumhane.html').write_text(html, encoding='utf-8')
