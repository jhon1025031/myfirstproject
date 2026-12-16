# NetMirrorLive — Complete Next.js Streaming Website & Android APK

## Quick Setup (New GitHub Repo + Vercel)
1. Upload all files from this ZIP to your new GitHub repository.
2. Import the repository into **Vercel**.
3. In Vercel **Project Settings -> Environment Variables**, add:
   - `NEXT_PUBLIC_TMDB_API_KEY` = your TMDB API key
4. Deploy on Vercel and connect `netmirrorlive.com`.
5. To build the Android APK, go to GitHub **Actions -> Build Android APK -> Run workflow**.

## Included Features
- **Sleek Dark UI**: Netflix-inspired hero slider, floating pill navbar, mobile bottom dock, and dark glass cards.
- **App Promotion**: Header `Get the app` pill button (desktop left of nav pill, mobile right of logo), sleek homepage `AppDownloadBanner` above Continue Watching, and dedicated `/app` page linked to Cloudflare R2.
- **Smart APK Detection**: Download buttons and banners render instantly on web (`0ms` delay) and automatically hide inside the Android APK.
- **Continue Watching + Watch Player**: Multi-server embed player, Season/Episode selector, `postMessage` auto-sync, and dedicated "Next Episode" button so watch history stays accurate.
- **GitHub Actions APK Pipeline**: Popunder/redirect blocker, auto-landscape immersive fullscreen, notch cutout fix, hidden background Adsterra ads (Native + Social Bar + 6 Banners), Maven 429 mirror fix, and `public/icon.png` launcher icon.
