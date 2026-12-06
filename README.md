# Pluto Massage

A responsive massage studio website built with React, Vite, Tailwind CSS, and React Router.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`.

## Project structure

- `src/components/` — reusable site sections and booking form
- `src/pages/` — public pages plus Login, Register, Dashboard, My Bookings, and Profile
- `src/data/` — service and testimonial content
- `src/context/` — Firebase authentication state
- `src/hooks/` — account booking data
- `src/layouts/` — shared page layout
- `public/images/` — brand assets and locally served editorial photography

## Firebase setup

1. Create a Firebase project and register a web app.
2. Enable **Email/Password** in Firebase Authentication, create a Cloud Firestore database, and configure the email-verification template.
3. Copy `.env.example` to `.env.local` and add the Firebase web app configuration values. Firebase web API keys identify the client project; never add Firebase Admin service-account credentials to this frontend.
4. Add the local development hostname under **Authentication → Settings → Authorized domains** if Firebase rejects it.
5. Deploy `firestore.rules` with the Firebase CLI: `firebase deploy --only firestore:rules`.
6. Start the app with `npm run dev`.

The public welcome page is `/`. Registration sends a real Firebase email-verification link and signs the new account out. Customers must verify their email before signing in; successful sign-in takes them to the dashboard. The main site, appointments, booking history, and profile require a verified account. Booking requests are written to Cloud Firestore under the signed-in user's UID. Firestore rules restrict customer reads to their own profile and bookings.

## Deploying to Vercel

1. Import `amiflexboyc-ship-it/pluto-massage` from GitHub in Vercel. The Vite defaults are `npm run build` and `dist`.
2. In the Vercel project settings, add the six `VITE_FIREBASE_*` values from your local `.env.local` for each deployment environment, then redeploy.
3. Add the deployed domain under Firebase Authentication → Settings → Authorized domains, and deploy `firestore.rules` to Firebase.

Firebase web app configuration is client-side; never add Firebase Admin service-account credentials to Vercel environment variables for this frontend.

### Administrator role

Administrator access is based only on trusted Firebase custom claims, never on a client-editable profile field. Grant the claim from a trusted server or secured local Admin SDK environment, after verifying the operator's identity:

```js
const account = await getAuth().getUser(uid)
await getAuth().setCustomUserClaims(uid, {
  ...account.customClaims,
  admin: true,
})
```

Do not ship Admin SDK credentials to the browser or commit them. Sign out and back in after setting the claim so Firebase refreshes the ID token. The app accepts `admin: true` (or `role: "admin"`); Firestore rules independently enforce administrator reads.
