# Rapido Clone – Full‑Stack Ride Hailing App

A full‑stack ride‑hailing application with separate user and captain (driver) experiences. It supports ride creation, fare estimation, captain discovery and assignment, live updates over WebSockets, OTP‑based ride start, and trip completion.

## Tech Stack
- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React (Vite), TailwindCSS, GSAP (animations)
- Realtime: Socket.IO (client + server)
- HTTP: Axios
- Geospatial/Maps: OpenStreetMap Nominatim (geocoding) + OSRM (routing)

## Project Structure
- backend/ – Express server, APIs, services, models, routes, middleware
- fronted/ – React UI (user & captain apps in one codebase)

## Key Features
- Users
  - Sign up / Login
  - Search pickup & destination with suggestions (Nominatim)
  - Get accurate fare estimates using OSRM distance and duration
  - Create ride requests and see captain assignments live
  - Track ride status: pending → accepted → ongoing → completed/cancelled
  - View ride history
- Captains (Drivers)
  - Sign up / Login
  - Receive new ride requests in real‑time via Socket.IO
  - Accept rides and start with OTP verification
  - Complete rides and see ride history
- Admin‑like Behaviors (internal)
  - Find captains in radius (currently simplified to online captains)
  - Map services handle geocoding and routing

## Unique Functionality
- OSRM + Nominatim integration for realistic routes and time estimates.
- Haversine fallback when OSRM is unavailable, so distance still works.
- OTP‑gated ride start to reduce fraud and mistakes.
- Live ride lifecycle updates to both user and captain over WebSockets.
- Distance and duration are persisted on rides, so UIs show true kilometers instead of placeholders.

## How Distance/Fare Works
- Geocoding: Nominatim converts addresses to lat/lng.
- Routing: OSRM returns route distance (meters) and duration (seconds).
- Fallback: If OSRM fails, we compute Haversine distance and estimate duration.
- Fare: Base fare + per‑km + per‑minute pricing depending on vehicle type.
- Persistence: `distance` and `duration` are saved on the ride for accurate display.

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- MongoDB running locally or a connection URI

### Environment Variables
Create `.env` files as needed.

Backend (backend/.env):
- MONGODB_URI=mongodb://localhost:27017/rapido
- JWT_SECRET=your_secret
- (Optional) CORS origins, Socket.IO config

Frontend (fronted/.env):
- VITE_BASE_URL=http://localhost:5000

### Install & Run

1) Backend
- cd backend
- npm install
- npm run dev (or npm start)

2) Frontend
- cd fronted
- npm install
- npm run dev

Visit http://localhost:5173 (default Vite dev port).

## API Overview (selected)
- Auth
  - POST /users/signup, /users/login
  - POST /captains/signup, /captains/login
- Map
  - GET /map/get-suggestions?input=TEXT
  - GET /map/get-distance-time?pickup=A&destination=B
  - GET /map/get-coordinates?address=TEXT
- Rides
  - GET /rides/get-fare?pickup=A&destination=B
  - POST /rides/create (user, requires auth)
  - POST /rides/confirm (captain, requires auth)
  - GET /rides/start-ride?rideId=...&otp=... (captain, requires auth)
  - POST /rides/end (captain, requires auth)
  - POST /rides/cancel (user, requires auth)
  - GET /rides/my (user history)
  - GET /rides/captain/my (captain history)
  - GET /rides/pending (captain queue)

## Data Models (simplified)
- User: fullname, email, phone, password hash, socketId
- Captain: fullname, email, phone, vehicle { type, numberPlate, capacity }, socketId
- Ride: user, captain, pickup, destination, status, distance (m), duration (s), fare, otp, timestamps

## Realtime Flows
- Users and captains connect via Socket.IO and register their socketId.
- After a ride is created, captains in radius are notified with a “new‑ride” payload.
- Accept/Start/End events notify the opposite party to update UI in real‑time.

## Development Notes
- Distance display in captain and user ride lists uses `ride.distance` saved on creation.
- If a ride was created before this logic existed, it may show “—” instead of km.
- Map rate‑limits: Nominatim requires a proper User‑Agent and considerate usage.

## Testing Tips
- Create a ride from “Himatnagar” to “Ahmedabad” to verify realistic distance and fare.
- Turn off OSRM to see Haversine fallback still produce distance and estimated duration.

## Roadmap / Improvements
- Geo‑indexed captain discovery and ETA to pickup
- Live map tracking during rides
- Surge pricing and availability windows
- In‑app payments
- Separate admin dashboard

## License
This project is for learning and demonstration purposes. Add your preferred license here.
