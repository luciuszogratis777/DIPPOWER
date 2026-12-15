DIP Power website - separate files
index.html       page structure
css/styles.css   all styling
js/script.js     pages, calculator, gallery, contact form
images/          logo, background photos (bg1-5), product pictures
_headers         security headers (Netlify / Cloudflare Pages)
.htaccess        security headers (Apache hosting)

Add project photos/videos: copy the files into images/ then add lines to the GALLERY list in js/script.js:
{type:'image', src:'images/job1.jpg', caption:'6 kW install'}
{type:'video', src:'images/job1.mp4', caption:'Install day'}

SECURITY BUILT IN (medium level)
- Fonts are stored in this folder: no outside website is contacted, so the policy blocks everything external
- HTTP is redirected to HTTPS, server version hidden, security.txt added for responsible reports
- Strict Content-Security-Policy: only this site's own scripts run, nothing can connect elsewhere
- Blocks the site from being embedded in other sites (clickjacking), blocks MIME sniffing
- Forces HTTPS (HSTS), limits browser permissions, hides folder listings, blocks hidden/backup files
- Contact form: hidden bot trap, 3-second minimum fill time, max 3 sends per hour, strict name and email checks, text is never inserted as HTML
- Page names are checked against a fixed list, so odd links cannot load other content

YOU STILL NEED TO DO (the code cannot do these)
1. Host on HTTPS only (Netlify, Cloudflare Pages, or a host with free SSL).
2. Turn on two-step login for your hosting, domain and email accounts, with strong different passwords.
3. Put the domain behind Cloudflare (free plan) for attack and bot protection.
4. Never put passwords or private customer data inside these files.
5. Keep a backup copy of this folder.
