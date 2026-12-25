// Site ayarları src/data/site.json dosyasındadır (Site Paneli → Site ayarları).
import fs from 'node:fs';

export default JSON.parse(fs.readFileSync(new URL('./data/site.json', import.meta.url), 'utf8'));
