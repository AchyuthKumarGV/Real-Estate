# EstateHub — MERN Real Estate Platform

Full-stack real estate app: **React (JS) + Vite + Plain CSS** on the frontend,
**Node + Express + MongoDB + JWT** on the backend, with **Cloudinary** for
image uploads.

## Project structure

```
estatehub/
├── backend/      Express API (auth, properties, image upload)
└── frontend/     Vite + React (JSX, plain CSS)
```

---

## 1) Backend setup

```bash
cd backend
npm install
cp .env.example .env     # then edit .env
npm start                # or: npm run dev  (nodemon)
```

### `.env` variables

| Var | Description |
|---|---|
| `PORT` | API port (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string for signing JWTs |
| `CLIENT_ORIGIN` | Comma-separated allowed origins. Any `localhost:*` is auto-allowed in dev. |
| `CLOUDINARY_CLOUD_NAME` | From Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | From Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | From Cloudinary dashboard |

### Get your Cloudinary credentials

1. Create a free account at <https://cloudinary.com/users/register/free>
2. Open <https://console.cloudinary.com/> → **Dashboard**
3. Copy **Cloud name**, **API Key** and **API Secret** into `.env`

### Seed demo data (optional)

```bash
npm run seed
# Demo seller → demo@estatehub.com / demo1234
```

### API endpoints

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/auth/register` | — | `{ name, email, password, role }` |
| POST | `/api/auth/login` | — | `{ email, password }` |
| GET  | `/api/auth/me` | ✅ | Current user |
| GET  | `/api/properties` | — | Supports `?location&type&listingType&minPrice&maxPrice` |
| GET  | `/api/properties/:id` | — | |
| POST | `/api/properties` | ✅ seller | Create listing |
| DELETE | `/api/properties/:id` | ✅ owner | |
| GET  | `/api/properties/mine/list` | ✅ seller | My listings |
| POST | `/api/upload` | ✅ | `multipart/form-data` field `image`, returns `{ url, publicId }` |

---

## 2) Frontend setup

```bash
cd frontend
npm install
cp .env.example .env     # set VITE_API_URL if backend isn't on :5000
npm run dev
```

Open the printed URL (usually <http://localhost:5173>).

---

## CORS — fix for "blocked by CORS policy"

The backend now accepts **any `http://localhost:*` origin** in development, so
Vite running on `5173`, `5174`, or any other port will work without changes.

For production, set `CLIENT_ORIGIN` to your real frontend URL(s), e.g.:

```
CLIENT_ORIGIN=https://estatehub.example.com,https://www.estatehub.example.com
```

---

## Image uploads (Cloudinary)

- Sellers can pick an image in **Dashboard → Add a new property**.
- The file is sent to `POST /api/upload` (Bearer JWT required).
- Express streams the buffer to Cloudinary via `cloudinary.uploader.upload_stream`
  into the `estatehub/` folder.
- The returned `secure_url` is stored on the `Property.image` field.

You can still paste an external image URL instead — both flows are supported.

---

## Run quickly

```bash
# terminal 1
cd backend  && npm install && npm start

# terminal 2
cd frontend && npm install && npm run dev
```
