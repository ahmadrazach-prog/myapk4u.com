#!/usr/bin/env python3
"""Insert deploy/Caddyfile.rules into the myapk4u.com block, right after 'encode gzip zstd'.
Usage: insert_caddy_rules.py /etc/caddy/Caddyfile deploy/Caddyfile.rules
Only touches the myapk4u.com block. Exits 0 if inserted or already present, 1 on problems."""
import sys

cf_path, rules_path = sys.argv[1], sys.argv[2]
text = open(cf_path).read()
if 'MyAPK4U SEO rebuild' in text:
    print('rules already present - nothing to insert')
    sys.exit(0)
lines = text.split('\n')
start = next((i for i, l in enumerate(lines) if l.strip() == 'myapk4u.com {'), None)
if start is None:
    print('ERROR: could not find a line "myapk4u.com {"'); sys.exit(1)
enc = None
depth = 0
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
