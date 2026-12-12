#!/usr/bin/env bash
# BİLSEM Hazırlık uygulamasını (Celal84/Bilsem) derleyip apps/bilsem/ klasörüne alır.
# Kullanım: bash tools/bilsem-al.sh [bilsem_klasoru]   (verilmezse geçici klasöre klonlanır)
# Bilsem deposu güncellenince yeniden çalıştırın. Bilsem'in kendi kodu değiştirilmez.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
src="${1:-}"
if [ -z "$src" ]; then src="$(mktemp -d)/bilsem"; git clone -q --depth 1 https://github.com/Celal84/Bilsem "$src"; fi
# Android'de uygulama file:// üzerinden açılır; modül betikleri orada engellendiği için tek parça klasik betik üretilir
cat > "$src/vite.homework.config.ts" <<'CFG'
import { mergeConfig } from 'vite';
import temel from './vite.config';
export default mergeConfig(temel, { build: { outDir: 'dist-homework', emptyOutDir: true, modulePreload: false, rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } } } });
CFG
(cd "$src" && npm ci --no-audit --no-fund --loglevel=error && npx vite build --config vite.homework.config.ts --logLevel error)
rm -f "$src/vite.homework.config.ts"
rm -rf "$here/apps/bilsem"; mkdir -p "$here/apps/bilsem"
cp -r "$src/dist-homework/." "$here/apps/bilsem/"
sed -i -E 's#<script type="module" crossorigin src=#<script defer src=#; s# crossorigin##g; /rel="manifest"/d' "$here/apps/bilsem/index.html"
rm -f "$here/apps/bilsem/sw.js" "$here/apps/bilsem/manifest.webmanifest" "$here/apps/bilsem/gizlilik.html"
echo "BİLSEM $(node -p "require('$src/package.json').version") → apps/bilsem ($(du -sh "$here/apps/bilsem" | cut -f1))"
rm -rf "$src/dist-homework"
