# API Documentation

Base URL: `http://localhost:3000/api`

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

### POST /auth/register

Register a new user.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### POST /auth/login

Login with email and password.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "jwt-token",
    "refreshToken": "refresh-token"
  }
}
```

## Organizations

### GET /organizations

Get all organizations for current user.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Youth Soccer League",
      "sport": "Soccer",
      "country": "USA"
    }
  ]
}
```

### POST /organizations

Create a new organization.

**Body:**
```json
{
  "name": "Youth Soccer League",
  "sport": "Soccer",
  "country": "USA",
  "description": "Local youth soccer organization"
}
```

### GET /organizations/:id

Get organization details.

### PUT /organizations/:id

Update organization.

### DELETE /organizations/:id

Delete organization.

## Teams

### GET /teams?organizationId=uuid

Get all teams for an organization.

### POST /teams

Create a new team.

**Body:**
```json
{
  "organizationId": "uuid",
  "name": "U12 Tigers",
  "ageGroup": "U12",
  "division": "Premier"
}
```

### GET /teams/:id

Get team details with members and schedule.

### PUT /teams/:id

Update team.

### DELETE /teams/:id

Delete team.

### POST /teams/:id/members

Add member to team.

**Body:**
```json
{
  "userId": "uuid",
  "role": "PLAYER",
  "jerseyNumber": 10
}
```

## Events

### GET /events?organizationId=uuid&startDate=2024-01-01&endDate=2024-12-31

Get events for date range.

### POST /events

Create new event.

**Body:**
```json
{
  "organizationId": "uuid",
  "title": "Practice Session",
  "type": "PRACTICE",
  "startTime": "2024-01-15T16:00:00Z",
  "endTime": "2024-01-15T18:00:00Z",
  "homeTeamId": "uuid"
}
```

### POST /events/:id/rsvp

RSVP to an event.

**Body:**
```json
{
  "status": "ATTENDING",
  "note": "Will be there!"
}
```

### POST /events/:id/attendance

Record attendance.

**Body:**
```json
{
  "userId": "uuid",
  "status": "PRESENT"
}
```

### POST /events/:id/result

Record game result.

**Body:**
```json
{
  "homeScore": 3,
  "awayScore": 2,
  "overtime": false
}
```

## Messages

### GET /messages/inbox

Get inbox messages.

**Query params:**
- page (default: 1)
- limit (default: 20)
- unreadOnly (true/false)

### POST /messages

Send a message.

**Body:**
```json
{
  "recipientIds": ["uuid1", "uuid2"],
  "subject": "Team Meeting",
  "body": "Don't forget our team meeting tomorrow!",
  "priority": "NORMAL"
}
```

### GET /messages/:id

Get message details.

### PATCH /messages/:id/read

Mark message as read.

## Registrations

### GET /registrations/forms?organizationId=uuid

Get registration forms.

### POST /registrations/forms

Create registration form.

### POST /registrations

Submit registration.

**Body:**
```json
{
  "formId": "uuid",
  "data": {
    "parentName": "Jane Doe",
    "emergencyContact": "+1234567890"
  },
  "waiverSigned": true
}
```

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": { ... }
}
```

**Status Codes:**
- 200 - Success
- 201 - Created
- 400 - Bad Request
- 401 - Unauthorized
- 403 - Forbidden
- 404 - Not Found
- 500 - Internal Server Error
