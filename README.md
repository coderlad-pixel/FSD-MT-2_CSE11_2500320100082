# Hotel Management System — Module 1: Room Management

REST API built with Node.js, Express.js, and MongoDB. This project includes only room management (CRUD).

## Room fields
- `roomNumber` — unique room number
- `roomType` — `Single`, `Double`, `Deluxe`, or `Suite`
- `price` — positive number
- `capacity` — integer-like numeric capacity from 1 to 10
- `status` — `Available`, `Occupied`, or `Maintenance`
- `description` — optional description
- `amenities` — array of strings, e.g. `["WiFi", "Air Conditioning", "TV"]`
- `createdAt` — automatically generated creation date
- `updatedAt` — automatically maintained update date

Mongoose `timestamps: true` creates and manages `createdAt` and `updatedAt`. Do not send either timestamp when creating a room.

## Setup
1. Install Node.js and MongoDB, and make sure MongoDB is running.
2. In this folder, run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and adjust `MONGO_URI` if needed.
4. Start the server:
   ```bash
   npm run dev
   ```
   Or use `npm start`.

The API runs at `http://localhost:5000`.

## REST endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/rooms` | Create a room |
| GET | `/api/rooms` | List all rooms |
| GET | `/api/rooms/:id` | Get one room |
| PUT | `/api/rooms/:id` | Update a room |
| DELETE | `/api/rooms/:id` | Delete a room |

## Example create-room request

`POST http://localhost:5000/api/rooms`

Set `Content-Type: application/json` and send:

```json
{
  "roomNumber": "101",
  "roomType": "Deluxe",
  "price": 2500,
  "capacity": 2,
  "status": "Available",
  "description": "Deluxe room with AC and WiFi",
  "amenities": ["WiFi", "Air Conditioning", "Television", "Mini Bar"]
}
```

The response includes `createdAt` and `updatedAt`, which MongoDB/Mongoose manages automatically.

For update, use `PUT /api/rooms/:id` and send the fields to change. The API prevents changing `createdAt` directly.

## Scope
Only Module 1 — Room Management. Customer and booking modules are not included.
