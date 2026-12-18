# Hotel Room Booking Management System

A REST API backend built with Node.js, Express.js, MongoDB and Mongoose.

## Features
- CRUD operations for rooms and customers.
- Room amenities stored as an array of strings.
- Automatic `createdAt` and `updatedAt` timestamps for all records.
- Create, view, update, cancel and delete bookings.
- MongoDB references between bookings, rooms and customers.
- Prevents overlapping bookings for the same room.
- Calculates booking amount from room price and number of nights.
- Validates dates, IDs, required fields and duplicate records.
- Centralized error handling.

## Requirements
- Node.js (LTS)
- MongoDB Community Server, or a MongoDB Atlas connection
- Postman (recommended for API testing)

## Installation

1. Extract the project ZIP and open the folder in VS Code.
2. Open the terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` in `.env`. For local MongoDB:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/hotel_booking
   ```

6. Start MongoDB if using a local installation.
7. Start the API:

   ```bash
   npm run dev
   ```

   Or use `npm start`.

8. Open `http://localhost:5000/`. You should see the API running message.

## API base URL
`http://localhost:5000/api`

## Example requests

### Create a room
POST `/api/rooms`

```json
{
  "roomNumber": "101",
  "roomType": "Deluxe",
  "pricePerNight": 2500,
  "capacity": 2,
  "amenities": ["Wi-Fi", "Air Conditioning", "Television", "Mini Fridge"]
}
```

### Create a customer
POST `/api/customers`

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "address": "Delhi, India"
}
```

### Create a booking
POST `/api/bookings`

Use the actual MongoDB `_id` values returned when you created the room and customer.

```json
{
  "customer": "CUSTOMER_OBJECT_ID",
  "room": "ROOM_OBJECT_ID",
  "checkIn": "2027-01-10",
  "checkOut": "2027-01-13"
}
```

The API calculates the amount automatically. With a room price of 2500 per night and three nights, the total is 7500.

## Booking overlap rule
A booking conflicts with an existing active booking when:

`existing.checkIn < requested.checkOut` AND `existing.checkOut > requested.checkIn`

This allows one guest to check out on the same date another guest checks in.

## Error responses
- `400` – Invalid input, dates or MongoDB ID.
- `404` – Room, customer, booking or route not found.
- `409` – Duplicate room number/email, overlapping booking or blocked deletion.
- `500` – Unexpected server error.

## Notes
- This is an educational administrator API. Authentication and role-based authorization are not included.
- The overlap check is application-level validation. For a production hotel system with concurrent booking traffic, use an appropriate transaction/locking strategy to prevent two simultaneous requests from booking the same room.
- `Completed` is available as a booking status in the schema; this starter API does not automatically mark bookings completed.


## Room amenities and creation date
Each room can store an `amenities` array, for example `["Wi-Fi", "Air Conditioning"]`.
Mongoose's `{ timestamps: true }` option automatically adds `createdAt` and
`updatedAt` to room documents (and to customer and booking documents). You do
not need to set `createdAt` manually. `createdAt` records when the room document
was first created; `updatedAt` changes when it is updated.
