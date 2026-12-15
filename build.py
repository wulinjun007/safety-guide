"""Build the standalone reader and the Markdown index. Python 3.9+."""
from base64 import b64encode
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent


def read(filename):
    return (ROOT / filename).read_text(encoding="utf-8")


def save(filename, text):
    (ROOT / filename).write_text(text, encoding="utf-8")


def build_offline():
    page = read("index.html").replace('lang="zh-Hans"', 'lang="zh-Hans" data-offline')
    page = re.sub(r'<link rel="preload".*?>|<meta property="og:image".*?>|<script src=.*?</script>', '', page)
    page = re.sub('<noscript>.*?</noscript>', '<noscript>离线阅读需要启用 JavaScript。</noscript>', page)
    css = read("style.css").replace('url("./assets/lessons.webp")', "none")
    page = page.replace('<link rel="stylesheet" href="./style.css">', '<style>\n' + css + '\n</style>')
    js = read("data.js") + '\n' + read("app.js")
    page = page.replace('</body>', '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>\n</body>')
    for asset in ['cover.webp', 'scenes.webp', 'mark.svg']:
        data = b64encode((ROOT / 'assets' / asset).read_bytes()).decode('ascii')
        mime = 'image/svg+xml' if asset.endswith('svg') else 'image/webp'
        page = page.replace('./assets/' + asset, 'data:' + mime + ';base64,' + data)
    assert './assets/' not in page and '<script src=' not in page
    save("offline.html", page)


def build_index():
    data = json.loads(read('data.js').split('=', 1)[1].strip().rstrip(';'))
    guides, projects = data['guides'], data['projects']
    assert len({p['repo'].lower() for p in projects}) == len(projects)
    assert len({g['id'] for g in guides}) == len(guides)
    assert sorted(p['rank'] for p in projects if p.get('rank')) == list(range(1, 21))
    out = ['# 安心指南', '', '整理于 2026 年 12 月 13 日。用于学习与准备。遇到紧急危险，请立即联系当地紧急服务。具体建议以原文和当地专业人员的指引为准。', '', '## 场景指南', '']
    for guide in guides:
        assert guide['sources'] and guide['steps']
        out.extend(['### ' + guide['title'], '', guide['summary'], ''])
        out.extend(f'{i}. {step}' for i, step in enumerate(guide['steps'], 1))
        out.extend(['', '参考原文', ''])
        for source in guide['sources']:
            out.append('- [{title}]({url}) · {org} · {region} · {lang}'.format(**source))
        out.append('')
    out.extend(['## GitHub 项目', '', '按场景和学习价值精选 20 项，其余供延伸阅读。请查阅原项目的许可、适用地区和维护状况。', ''])
    for item in projects:
        label = ('精选 ' + str(item['rank']) + ' · ') if item.get('rank') else ''
        site = ' · [项目网站](' + item['site'] + ')' if item['site'] else ''
        if item.get('image'):
            assert (ROOT / item['image']).is_file() and item.get('site')
        out.extend(['### ' + label + item['name'], '',
                    '[GitHub](https://github.com/' + item['repo'] + ')' + site + ' · ' + item['license'],
                    '', item['summary'], '', item['learn'], '',
                    ('仓库已归档。' if item['archived'] else '') + item['limit'], ''])
    save("reference.md", '\n'.join(out))


if __name__ == '__main__':
    build_index()
    build_offline()
