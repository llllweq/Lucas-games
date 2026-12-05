#!/usr/bin/env python3
"""Hosting check for Lucas Games.  Usage: python3 tools/check-hosting.py [--write]
Sets  host: local|remote  and  checked: ok|broken  on every game in games.json (with --write).
local  = game files live in this repo (same origin as the site).
remote = path is an absolute URL on another domain; fetched and tested (200, no redirect to another
         host, no X-Frame-Options / CSP frame-ancestors block, no top-frame redirect, no ad scripts).
Local games are also scanned for: missing files, iframes to other sites, top-frame redirects, ad networks.
"""
import json, re, sys, os, urllib.request, urllib.parse
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_HOST = 'llllweq.github.io'
ADS = re.compile(r'adsbygoogle|googlesyndication|doubleclick\.net|adsterra|popads|propellerads|taboola|outbrain|amazon-adsystem', re.I)
TOP_REDIR = re.compile(r'(top|parent)\s*\.\s*location\s*(\.href\s*)?=[^=]|(top|parent)\s*\.\s*location\s*\.\s*(replace|assign)\s*\(', re.I)
EXT_IFRAME = re.compile(r'<iframe\b[^>]*\bsrc\s*=\s*["\']?(?:https?:)?//([^/"\'\s>]+)', re.I)

def scan_text(t, own_host=None):
    probs = []
    if ADS.search(t): probs.append('ad network reference')
    if TOP_REDIR.search(t): probs.append('top-frame redirect')
    for m in EXT_IFRAME.finditer(t):
        if m.group(1) != own_host: probs.append('iframe to ' + m.group(1))
    return probs

def check_local(g):
    p = g['path']; f = os.path.join(ROOT, p if p.endswith('.html') else p + 'index.html')
    if not os.path.isfile(f): return 'broken', ['missing ' + p]
    probs = []
    base = os.path.dirname(f)
    for dp, _, fs in os.walk(base):
        if '/node_modules' in dp: continue
        for n in fs:
            if n.endswith(('.html', '.js')):
                try: t = open(os.path.join(dp, n), errors='ignore').read()
                except Exception: continue
                if len(t) > 3_000_000: continue
                for pr in scan_text(t): probs.append(pr + ' in ' + os.path.relpath(os.path.join(dp, n), ROOT))
    return ('broken' if probs else 'ok'), probs

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None

def check_remote(g):
    url = g['path']; host0 = urllib.parse.urlparse(url).netloc; probs = []
    op = urllib.request.build_opener(NoRedirect)
    cur = url
    try:
        for _ in range(5):
            try: r = op.open(urllib.request.Request(cur, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20); break
            except urllib.error.HTTPError as e:
                if e.code in (301, 302, 303, 307, 308):
                    cur = urllib.parse.urljoin(cur, e.headers['Location'])
                    if urllib.parse.urlparse(cur).netloc != host0: return 'broken', ['redirects to another host: ' + cur]
                    continue
                return 'broken', ['HTTP %d' % e.code]
        else: return 'broken', ['too many redirects']
    except Exception as e: return 'broken', ['fetch failed: %s' % e]
    h = r.headers
    if r.status != 200: probs.append('HTTP %d' % r.status)
    xfo = (h.get('X-Frame-Options') or '').upper()
    if xfo: probs.append('X-Frame-Options: ' + xfo)
    if 'frame-ancestors' in (h.get('Content-Security-Policy') or '').lower(): probs.append('CSP frame-ancestors')
    body = r.read(3_000_000).decode('utf-8', 'ignore')
    probs += scan_text(body, host0)
    return ('broken' if probs else 'ok'), probs

def main():
    path = os.path.join(ROOT, 'games.json'); games = json.load(open(path))
    cnt = {'local': 0, 'remote': 0}; bad = []
    for g in games:
        remote = re.match(r'https?://', g['path']) and urllib.parse.urlparse(g['path']).netloc != SITE_HOST
        g['host'] = 'remote' if remote else 'local'; cnt[g['host']] += 1
        st, probs = (check_remote if remote else check_local)(g)
        g['checked'] = st
        if st != 'ok': bad.append((g['id'], probs))
    print('local %d  remote %d  broken %d' % (cnt['local'], cnt['remote'], len(bad)))
    for i, p in bad: print(' ', i, p)
    if '--write' in sys.argv:
        with open(path, 'w') as f: f.write('[\n' + ',\n'.join(json.dumps(g, ensure_ascii=False, indent=0, separators=(',', ': ')).replace('\n{', '{') for g in games) + '\n]\n')
        print('games.json updated')
if __name__ == "__main__": main()
