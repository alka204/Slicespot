# SliceSpot - Food Delivery Website

A modern food delivery website similar to Zomato, built with React, Node.js, and Firebase.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: Firebase (Auth + Firestore)

## Features

- Homepage with hero search section
- Food categories (Pizza, Burger, Pasta, Drinks, Desserts)
- Restaurant listing page
- Food menu page
- Add to cart functionality
- Login and signup with Firebase
- Responsive design

## Setup

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Copy your Firebase config and add to `frontend/src/firebase/config.js`

### 3. Environment Variables

Create `frontend/.env` with your Firebase config:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Run Development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
