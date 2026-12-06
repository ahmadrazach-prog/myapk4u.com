#!/usr/bin/env python3
"""(Re)install the MyAPK4U rules inside the myapk4u.com block, right after 'encode gzip zstd'.
Safe to run many times: any earlier copy of the rules (hand-pasted or from this script) is removed first.
Usage: insert_caddy_rules.py /etc/caddy/Caddyfile deploy/Caddyfile.rules
Only touches the myapk4u.com block. Exit 0 = ok, 1 = problem (file left unchanged)."""
import sys

BEGIN_MARK = '# --- MyAPK4U SEO rebuild'
END_MARK = '# --- end of MyAPK4U SEO rebuild'
FIRST = 'Old modded / unofficial app pages'
LAST = 'redir @cat_noslash {path}/ 301'

cf_path, rules_path = sys.argv[1], sys.argv[2]
lines = open(cf_path).read().split('\n')

# 1) remove every earlier copy of the rules
removed = 0
while True:
    first = next((i for i, l in enumerate(lines) if FIRST in l), None)
    if first is None:
        break
    last = next((i for i in range(first, len(lines)) if lines[i].strip() == LAST), None)
    if last is None:
        print('ERROR: found the start of old rules but not their end - not changing anything.'); sys.exit(1)
    s, e = first, last
    if s > 0 and BEGIN_MARK in lines[s - 1]:
        s -= 1
    if e + 1 < len(lines) and END_MARK in lines[e + 1]:
        e += 1
    # drop one blank line left behind before the removed block
    if s > 0 and lines[s - 1].strip() == '' and (e + 1 >= len(lines) or lines[e + 1].strip() == ''):
        s -= 1
    del lines[s:e + 1]
    removed += 1
if removed:
    print('removed %d earlier copy/copies of the rules' % removed)

# 2) insert one fresh copy inside the myapk4u.com block
start = next((i for i, l in enumerate(lines) if l.strip() == 'myapk4u.com {'), None)
if start is None:
    print('ERROR: could not find a line "myapk4u.com {"'); sys.exit(1)
enc, depth = None, 0
for i in range(start, len(lines)):
    depth += lines[i].count('{') - lines[i].count('}')
    if lines[i].strip() == 'encode gzip zstd' and enc is None:
        enc = i
    if depth <= 0:
        break
if enc is None:
    print('ERROR: no "encode gzip zstd" line inside the myapk4u.com block'); sys.exit(1)
rules = open(rules_path).read().rstrip('\n').split('\n')
lines[enc + 1:enc + 1] = [''] + rules
open(cf_path, 'w').write('\n'.join(lines))
print('inserted %d lines after line %d' % (len(rules), enc + 1))
