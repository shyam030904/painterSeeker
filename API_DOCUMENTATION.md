# Painter Booking API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "role": "customer", // or "painter"
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

#### POST /auth/login
Login user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /auth/profile
Get current user profile (Protected)

### Bookings

#### POST /bookings
Create new booking (Customer only)
```json
{
  "painterId": "painter_id",
  "serviceType": "interior",
  "areaSize": 1200,
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "preferredDate": "2024-02-15T10:00:00Z",
  "description": "Need interior painting for living room"
}
```

#### GET /bookings
Get user's bookings (Protected)
Query parameters:
- `status`: Filter by status (pending, accepted, in_progress, completed, cancelled)

#### PUT /bookings/:id/status
Update booking status (Protected)
```json
{
  "status": "accepted",
  "estimatedCost": 1500,
  "painterNotes": "Will start next Monday"
}
```

#### POST /bookings/:id/messages
Add message to booking (Protected)
```json
{
  "message": "When can we schedule the work?"
}
```

### Painters

#### POST /painters/profile
Create painter profile (Painter only)
```json
{
  "businessName": "Pro Painters LLC",
  "description": "Professional painting services with 10+ years experience",
  "serviceTypes": ["interior", "exterior"],
  "experience": 10,
  "hourlyRate": 50,
  "serviceAreas": ["New York", "Brooklyn", "Queens"],
  "availability": {
    "monday": { "available": true, "hours": "9AM-5PM" },
    "tuesday": { "available": true, "hours": "9AM-5PM" }
  }
}
```

#### PUT /painters/profile
Update painter profile (Painter only)

#### GET /painters/profile/:id?
Get painter profile (Protected)

#### GET /painters
Search painters (Public)
Query parameters:
- `serviceType`: Filter by service type
- `location`: Filter by location
- `minRating`: Minimum rating
- `maxRate`: Maximum hourly rate
- `page`: Page number
- `limit`: Results per page

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Error Response Format
```json
{
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

## Booking Status Flow
```
pending → accepted → in_progress → completed
    ↓         ↓           ↓
cancelled  cancelled  cancelled
```