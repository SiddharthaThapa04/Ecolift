# Ecolift Monorepo

Ecolift is a multi-application ride-hailing platform with:

- a backend API (`Express + MongoDB + Socket.IO`),
- a mobile app for riders/users (`Expo React Native`),
- an admin dashboard (`React`).

This README gives a full project-at-a-glance view, including folder structure, setup, and run instructions.

## Project Structure

```text
Ecolift/
├── ecolift-backend/
│   ├── package.json                 # wrapper package
│   └── sid/                         # main backend service
│       ├── server.js                # server bootstrap
│       ├── socket.js                # Socket.IO setup
│       ├── cronJobs/                # scheduled jobs
│       ├── src/
│       │   ├── app.js               # Express app and middleware
│       │   ├── api/                 # routes, schemas, middlewares
│       │   ├── models/              # Mongoose models
│       │   ├── services/            # business logic
│       │   └── utils/               # config/helpers/logging
│       ├── scripts/                 # worker/shell scripts
│       ├── test/                    # backend tests
│       └── uploads/                 # uploaded files
├── ecolift-mobile/
│   ├── App.js                       # app entry and navigation
│   ├── assets/
│   ├── context/                     # app state contexts
│   ├── screens/
│   │   ├── User Screens/            # user app screens
│   │   └── Rider Screens/           # rider app screens
│   └── services/                    # API/socket service layer
└── ecolift-admin/
    ├── public/
    └── src/
        ├── layout/
        ├── pages/                   # admin pages (users/riders/verification)
        ├── services/                # API service functions
        └── utils/axios/             # axios config/interceptors
```

## Architecture Overview

### 1) Backend (`ecolift-backend/sid`)

- Node.js API server using Express.
- MongoDB persistence via Mongoose models.
- JWT-based authentication and role-based access middleware.
- Socket.IO support for real-time ride updates.
- Cron jobs for recurring maintenance tasks (for example free-ride reset).
- Worker support (Bull/Redis) for background tasks.

### 2) Mobile App (`ecolift-mobile`)

- Expo React Native app.
- Split experiences for standard users and riders.
- Uses Axios service layer for backend communication.
- Uses Socket.IO client for live ride status events.
- Includes map/location capabilities (`expo-location`, `react-native-maps`).

### 3) Admin App (`ecolift-admin`)

- React web dashboard (CRA-based).
- Handles management flows such as users, riders, and verification.
- Uses Axios with auth token interception from cookie storage.

## How Apps Connect

- REST API base pattern: `http://<backend-host>:3001/api/v1`
- Realtime socket endpoint: `http://<backend-host>:3001`
- Current codebase has hardcoded base URLs:
  - Mobile: `http://172.20.10.2:3001`
  - Admin: `http://localhost:3001/api/v1`

If you run everything locally, align these URLs for your machine/network.

## Prerequisites

- Node.js 18+ recommended
- npm or pnpm
- MongoDB running locally or remotely
- Redis (required if running background worker features)
- Expo Go / Android emulator / iOS simulator for mobile testing

## Environment Variables

Create environment files before running apps.

### Backend (`ecolift-backend/sid/.env`)

Expected keys used in code include:

- `PORT`
- `DATABASE_URL`
- `NODE_ENV`
- `LOG_LEVEL`
- `JWT_SECRET`
- `JWT_EXPIRY`
- `NODEMAILER_HOST`
- `NODEMAILER_PORT`
- `NODEMAILER_USER`
- `NODEMAILER_PASS`
- `NODEMAILER_SECURE`
- `REDIS_URL`
- `BG_TASKS_QUEUE`
- (email service-related vars used in some flows) `SMTP_SERVICE`, `SMTP_MAIL`, `SMTP_PASS`

> Do not commit real secrets. Keep `.env` files local.

### Mobile/Admin

- They currently rely mostly on hardcoded API URLs in source.
- For team setup, prefer replacing hardcoded URLs with environment-based config.

## Local Setup and Run

Run each app in a separate terminal.

### Backend

```bash
cd ecolift-backend/sid
npm install
npm run devstart
```

Useful backend scripts:

- `npm start` - run server
- `npm run devstart` - nodemon development mode
- `npm run test` - run tests
- `npm run coverage` - test coverage
- `npm run lint` - lint checks
- `npm run worker` - background worker

### Mobile

```bash
cd ecolift-mobile
pnpm install
pnpm start
```

Useful mobile scripts:

- `pnpm android`
- `pnpm ios`
- `pnpm web`

### Admin

```bash
cd ecolift-admin
pnpm install
pnpm start
```

Useful admin scripts:

- `pnpm build`
- `pnpm test`

## Development Notes

- The runnable backend project is inside `ecolift-backend/sid`, not directly at `ecolift-backend`.
- Keep API host/port config consistent across backend, mobile, and admin when changing environments.
- Validate CORS and socket host settings if frontend apps cannot connect.
- Consider centralizing environment config for mobile/admin to avoid hardcoded URLs.

## Suggested Next Improvements

- Add `.env.example` files for all three apps with documented required keys.
- Move API/socket base URLs to env-based config in mobile/admin.
- Add one command runner (workspace scripts) for starting all services in development.
- Add architecture diagram and API endpoint summary in backend docs.
