// Yeni yazı oluşturur:  npm run new -- "Yazının Başlığı"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('Kullanım: npm run new -- "Yazının Başlığı"'); process.exit(1); }

const TR = { ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', Ö: 'o', Ş: 's', Ü: 'u' };
const slug = title.replace(/[çğıİöşüÇĞÖŞÜ]/g, (c) => TR[c]).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'posts', slug + '.md');
if (fs.existsSync(file)) { console.error('Zaten var: ' + file); process.exit(1); }

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(file, `---
title: ${JSON.stringify(title)}
description: ""
date: ${today}
category: Yazılım
tags: []
cover:
draft: true
---

Yazmaya buradan başla…
`);
console.log(`✓ posts/${slug}.md oluşturuldu → /blog/${slug}/  (yayınlamak için "draft: true" satırını sil)`);
