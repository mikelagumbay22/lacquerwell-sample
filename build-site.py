#!/usr/bin/env python3
"""Generate index.html + one stub html per inner page from src/site.json."""
import json, os
site = json.load(open('src/site.json'))
fonts = site['fonts']['href']
def html(slug, title, desc):
    depth = '../' if slug else './'
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<meta name="description" content="{desc}" />
<link rel="icon" href="data:," />
<meta name="theme-color" content="{site['colors']['bg']}" />
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="{fonts}" />
</head>
<body>
<div id="root" data-page="{slug}"></div>
<script type="module" src="{'/src/main.jsx'}"></script>
</body>
</html>
"""
open('index.html','w').write(html('', f"{site['name']} · {site['tagline']}", site['description']))
for p in site['pages']:
    if not p['slug']: continue
    os.makedirs(p['slug'], exist_ok=True)
    open(f"{p['slug']}/index.html",'w').write(html(p['slug'], f"{p['label']} · {site['name']}", site['description']))
os.makedirs('public', exist_ok=True)
open('public/robots.txt','w').write("User-agent: *\nDisallow: /\n")
open('public/.nojekyll','w').write('')
print('pages ok')
