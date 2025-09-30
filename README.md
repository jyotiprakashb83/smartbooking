
# Aura Appointment Booking - API Documentation

This document outlines the mock API endpoints for the Aura appointment booking application.

**Note:** The application is currently running with mock data. The following endpoints represent the contract the frontend would expect from a real backend.

## Authentication

### `POST /api/auth/vendor/login`
Logs in a vendor.

- **Request Body:**
  ```json
  {
    "email": "vendor@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "jwt.token.string",
    "vendorId": "vendor-1"
  }
  ```

### `POST /api/auth/vendor/register`
Registers a new vendor.
- **Request Body:**
  ```json
  {
    "name": "New Salon",
    "email": "new@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "jwt.token.string",
    "vendorId": "vendor-new"
  }
  ```

## Public Endpoints

### `GET /api/vendors`
Retrieves a list of all featured vendors.
- **Response:** `Vendor[]`

### `GET /api/vendors/:id`
Retrieves the public profile for a specific vendor.
- **Response:** `Vendor`

### `GET /api/vendors/:id/services`
Retrieves the services offered by a specific vendor.
- **Response:** `Service[]`

### `GET /api/vendors/:id/availability`
Retrieves the available time slots for a vendor on a given date.
- **Query Params:** `date=YYYY-MM-DD`
- **Response:** `string[]` (e.g., `["09:00 AM", "10:00 AM"]`)


## User Endpoints (Authenticated)

### `GET /api/users/:userId/appointments`
Retrieves a list of upcoming and past appointments for a user.
- **Response:** `Appointment[]`

### `POST /api/appointments`
Books a new appointment.
- **Request Body:**
  ```json
  {
    "vendorId": "vendor-1",
    "serviceId": "service-1",
    "providerName": "Sarah",
    "date": "2023-10-26",
    "time": "10:00 AM",
    "userDetails": {
      "name": "Jane Doe",
      "email": "jane.doe@example.com",
      "phone": "123-456-7890",
      "notes": "Allergic to lavender."
    }
  }
  ```
- **Response:** `Appointment`

### `PUT /api/appointments/:appointmentId`
Updates (reschedules) an existing appointment.
- **Response:** `Appointment`

### `DELETE /api/appointments/:appointmentId`
Cancels an appointment.
- **Response:** `{ "success": true }`


## Vendor Endpoints (Authenticated)

### `GET /api/vendor/dashboard`
Retrieves overview data for the vendor dashboard.
- **Response:**
  ```json
  {
    "upcomingBookings": 3,
    "revenueSummary": 150,
    "todaysSchedule": [
      { "id": "appt-1", "serviceName": "Haircut", "clientName": "Sarah", "time": "10:00 AM - 11:00 AM" }
    ]
  }
  ```

### `GET /api/vendor/clients`
Retrieves the client list for the vendor.
- **Response:** `Client[]`

### `GET /api/vendor/analytics`
Retrieves analytics data.
- **Query Params:** `period=daily|weekly|monthly|annually`
- **Response:**
  ```json
  {
    "totalBookings": 12,
    "revenue": 850,
    "bookingsOverTime": [{ "name": "Monday", "bookings": 3 }, ...],
    "popularServices": [{ "name": "Haircut", "percentage": 45 }, ...]
  }
  ```

---
## Required Dependencies
This project uses the `recharts` library for charting. To run this project locally, you would need to install it:
```bash
npm install recharts
```
