# Rhythmix

Rhythmix is a music platform built with Next.js App Router where listeners discover and stream tracks, and artists upload music with optional fractional NFT ownership.

## What is implemented

- **Role-based auth** with JWT cookie sessions (`user`, `artist`, `admin`)
- **User experience**: dashboard, search, library, playlists, likes, settings, NFT marketplace, recommendations
- **Artist experience**: dashboard, analytics, song management, upload flow, earnings page
- **Music playback**: shared player state via `PlayerContext` + mini player UI
- **NFT flow**: list NFT-enabled songs and buy shares with transaction records
- **MongoDB models** for users, songs, playlists, and transactions

## Tech stack

- Next.js `16.2.1` (App Router)
- React `19.2.4`
- MongoDB + Mongoose
- Tailwind CSS v4
- JWT + bcryptjs auth

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/rhythmix
JWT_SECRET=your-strong-secret
JWT_EXPIRES_IN=7d
```

3. Run the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Available scripts

- `npm run dev` - start local dev server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - run ESLint

## App route map

- `/` landing page
- `/login`, `/signup` auth pages
- User area (`app/(user)`): `/dashboard`, `/search`, `/marketplace`, `/library`, `/settings`, `/playlist/[id]`, `/song/[id]`
- Artist area (`app/artist`): `/artist/dashboard`, `/artist/analytics`, `/artist/songs`, `/artist/upload`, `/artist/earnings`

## API routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### Users

- `GET/PUT /api/user/profile`
- `GET/POST /api/user/liked`
- `GET /api/user/holdings`

### Songs

- `GET/POST /api/songs`
- `GET/PUT/DELETE /api/songs/[id]`

### Playlists

- `GET/POST /api/playlists`
- `GET/PUT/DELETE /api/playlists/[id]`

### Discovery

- `GET /api/search`
- `GET /api/recommendations`
- `GET /api/artists`
- `GET /api/artists/[id]`

### NFTs

- `GET /api/nft`
- `GET/POST /api/nft/[id]` (`POST` buys shares for authenticated users)

## Auth and access control

- `middleware.js` protects app routes using `rhythmix_token` and role checks for `/artist/*`
- API routes that require auth use `withAuth` (`lib/middleware.js`)
- Auth cookie is HTTP-only and set for 7 days by default

## Data models

- `User`: profile, role, social graph, liked songs, playlists, wallet
- `Song`: metadata, stream count, NFT share metadata, ownership records
- `Playlist`: owner + songs collection
- `Transaction`: NFT buy/sell records

## Notes

- Uploaded track media currently expects hosted URLs (examples in UI use Cloudinary-style URLs).
- Next image remote hosts are configured for Cloudinary, Google user content, and Unsplash.
