# PPS School - PWA

Files: index.html, manifest.json, sw.js, icons/ (sab ek hi folder mein rakhein).

## Online karne ka tareeqa (GitHub Pages)
1. Zip extract karein.
2. GitHub repo mein sab files aur `icons` folder upload karein (Add file -> Upload files).
3. Settings -> Pages -> Branch: main, /(root) -> Save.
4. Link kholein (HTTPS zaroori hai). Chrome: Menu -> Install app. iPhone: Share -> Add to Home Screen.

## Update karna
`index.html` badalne ke baad `sw.js` mein `const V='pps-v1'` ko `pps-v2` kar dein, taake purani cache hat jaye.

## Note
Data har device ke browser mein save hota hai (localStorage). Backup tab se backup lete rahein.
