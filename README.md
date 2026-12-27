# Event Planner

A mobile-first web portal for booking event design and decoration: birthdays, mehndi, baraat/walima and engagements, with flowers, lights and balloons.

## Features

- Pick an event and decoration add-ons
- Booking form with client and server validation
- Bookings saved in MongoDB, with an optional WhatsApp message
- Password-protected admin page at `/admin` (view bookings, call, WhatsApp, update status)
- Photo gallery with a full-screen viewer
- Call, email and WhatsApp contact options

## Tech stack

- **Frontend:** React 18, TypeScript, Vite, plain CSS (`theme.css`, `global.css`)
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB with Mongoose

## Project structure

```
event-planner/
├── client/
│   ├── public/images/      # Images and gallery photos
│   └── src/
│       ├── styles/         # theme.css, global.css
│       ├── App.tsx
│       ├── BookingForm.tsx
│       ├── Gallery.tsx
│       ├── Admin.tsx
│       ├── data.ts         # Contact details, events, add-ons
│       └── galleryData.ts  # Gallery photos
├── server/
│   └── src/
│       ├── index.ts        # API and static file server
│       ├── admin.ts        # Admin routes
│       └── Booking.ts      # Mongoose model
└── package.json            # Production build and start scripts
```

## Getting started

### Requirements

- Node.js 22.9 or newer
- MongoDB (local or MongoDB Atlas)

### 1. Clone

```bash
git clone https://github.com/unknowncoder-art/event-planner.git
cd event-planner
```

### 2. Backend

```bash
cd server
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run dev
```

Set these values in `server/.env`:

| Variable         | Description                          |
| ---------------- | ------------------------------------ |
| `PORT`           | API port (default `5000`)            |
| `MONGO_URI`      | MongoDB connection string            |
| `ADMIN_PASSWORD` | A long password for the admin page   |

### 3. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. The admin page is at `http://localhost:5173/admin`.

## Customization

- **Contact details:** edit `CONTACT` in `client/src/data.ts`.
- **Colors and fonts:** edit `client/src/styles/theme.css`.
- **Gallery:** add photos to `client/public/images/gallery/` and list them in `client/src/galleryData.ts`.
- **Events and add-ons:** edit `client/src/data.ts`, and update the matching `enum` lists in `server/src/Booking.ts`. Otherwise the server rejects the booking.

## API

| Method  | Endpoint                  | Description            | Auth  |
| ------- | ------------------------- | ---------------------- | ----- |
| `POST`  | `/api/bookings`           | Create a booking       | None  |
| `GET`   | `/api/admin/bookings`     | List latest 200        | Admin |
| `PATCH` | `/api/admin/bookings/:id` | Update booking status  | Admin |

Admin requests send the password in the `x-admin-password` header. Statuses are `new`, `confirmed`, `done` and `cancelled`.

## Deployment (Render)

| Setting       | Value           |
| ------------- | --------------- |
| Build command | `npm run build` |
| Start command | `npm start`     |

Add `MONGO_URI`, `ADMIN_PASSWORD` and `NODE_VERSION=22` as environment variables. In production, the Express server serves both the website and the API.

Never commit your `.env` file.