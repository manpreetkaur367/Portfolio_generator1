# 🔌 API Documentation

Complete REST API documentation for the AI Portfolio Generator backend.

**Base URL**: `http://localhost:4000/api`  
**Production**: `https://your-domain.com/api`

---

## Table of Contents

1. [Authentication](#authentication)
2. [Health Check](#health-check)
3. [Portfolio Endpoints](#portfolio-endpoints)
4. [AI Enhancement](#ai-enhancement)
5. [Error Codes](#error-codes)
6. [Examples](#examples)

---

## Authentication

### Overview
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the `Authorization` header:

```
Authorization: Bearer <your-jwt-token>
```

**Note**: In development mode, if no token is provided, the API falls back to a `guest` user.

---

### Register User

**Endpoint**: `POST /api/auth/signup`

**Description**: Create a new user account

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors**:
- `400`: Email already exists
- `500`: Server error

---

### Login User

**Endpoint**: `POST /api/auth/login`

**Description**: Authenticate user and receive JWT token

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors**:
- `400`: Invalid credentials
- `404`: User not found
- `500`: Server error

---

## Health Check

### Check API Status

**Endpoint**: `GET /api/health`

**Description**: Check if API and database are operational

**Authentication**: Not required

**Response** (200):
```json
{
  "ok": true,
  "dbConnected": true
}
```

**Fields**:
- `ok`: Always `true` if server is responding
- `dbConnected`: `true` if MongoDB is connected, `false` if using in-memory fallback

---

## Portfolio Endpoints

### Create Portfolio

**Endpoint**: `POST /api/portfolios`

**Description**: Create a new portfolio

**Authentication**: Optional (uses guest in dev)

**Request Body**:
```json
{
  "name": "John Doe",
  "role": "Full Stack Developer",
  "about": "Passionate developer with 5 years of experience...",
  "skills": ["React", "Node.js", "MongoDB", "TypeScript"],
  "projects": [
    {
      "title": "E-commerce Platform",
      "description": "Built a scalable e-commerce solution...",
      "tech": ["React", "Express", "PostgreSQL"]
    }
  ],
  "experience": [
    {
      "company": "Tech Corp",
      "role": "Senior Developer",
      "duration": "2020-2023",
      "description": "Led a team of 5 developers..."
    }
  ],
  "education": [
    {
      "institution": "University of Technology",
      "degree": "B.S. Computer Science",
      "year": "2019"
    }
  ],
  "contact": {
    "email": "john@example.com",
    "phone": "+1234567890",
    "linkedin": "linkedin.com/in/johndoe",
    "github": "github.com/johndoe"
  },
  "theme": {
    "mode": "light",
    "primary": "#2563eb"
  }
}
```

**Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f191e810c19729de860ea",
  "name": "John Doe",
  "role": "Full Stack Developer",
  "about": "Passionate developer...",
  "skills": ["React", "Node.js", "MongoDB", "TypeScript"],
  "projects": [...],
  "experience": [...],
  "education": [...],
  "contact": {...},
  "theme": {
    "mode": "light",
    "primary": "#2563eb"
  },
  "createdAt": "2026-02-02T08:00:00.000Z",
  "updatedAt": "2026-02-02T08:00:00.000Z"
}
```

**Errors**:
- `400`: Validation error
- `500`: Server error

---

### List Portfolios

**Endpoint**: `GET /api/portfolios`

**Description**: Get all portfolios for authenticated user

**Authentication**: Optional (uses guest in dev)

**Query Parameters**: None

**Response** (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "role": "Full Stack Developer",
    "about": "Passionate developer...",
    "createdAt": "2026-02-02T08:00:00.000Z",
    "updatedAt": "2026-02-02T08:00:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "role": "UI/UX Designer",
    "about": "Creative designer...",
    "createdAt": "2026-02-01T12:00:00.000Z",
    "updatedAt": "2026-02-01T12:00:00.000Z"
  }
]
```

**Errors**:
- `500`: Server error

---

### Get Single Portfolio

**Endpoint**: `GET /api/portfolios/:id`

**Description**: Get a specific portfolio by ID

**Authentication**: Optional (uses guest in dev)

**URL Parameters**:
- `id`: Portfolio ID (MongoDB ObjectId or string)

**Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f191e810c19729de860ea",
  "name": "John Doe",
  "role": "Full Stack Developer",
  "about": "Passionate developer...",
  "skills": ["React", "Node.js", "MongoDB"],
  "projects": [...],
  "experience": [...],
  "education": [...],
  "contact": {...},
  "theme": {...},
  "createdAt": "2026-02-02T08:00:00.000Z",
  "updatedAt": "2026-02-02T08:00:00.000Z"
}
```

**Errors**:
- `404`: Portfolio not found
- `500`: Server error

---

### Update Portfolio

**Endpoint**: `PUT /api/portfolios/:id`

**Description**: Update an existing portfolio

**Authentication**: Optional (uses guest in dev)

**URL Parameters**:
- `id`: Portfolio ID

**Request Body**: (Same as Create, all fields optional)
```json
{
  "name": "John Doe Updated",
  "role": "Senior Full Stack Developer",
  "about": "Updated bio...",
  "theme": {
    "mode": "dark",
    "primary": "#7c3aed"
  }
}
```

**Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe Updated",
  "role": "Senior Full Stack Developer",
  "about": "Updated bio...",
  "updatedAt": "2026-02-02T09:00:00.000Z"
}
```

**Errors**:
- `404`: Portfolio not found
- `400`: Validation error
- `500`: Server error

---

### Delete Portfolio

**Endpoint**: `DELETE /api/portfolios/:id`

**Description**: Delete a portfolio

**Authentication**: Optional (uses guest in dev)

**URL Parameters**:
- `id`: Portfolio ID

**Response** (200):
```json
{
  "ok": true
}
```

**Errors**:
- `404`: Portfolio not found
- `500`: Server error

---

## AI Enhancement

### Refine Text with AI

**Endpoint**: `POST /api/portfolios/ai/refine`

**Description**: Use AI to improve text (bio, project descriptions, etc.)

**Authentication**: Optional (uses guest in dev)

**Prerequisites**: `OPENAI_API_KEY` must be set in server environment

**Request Body**:
```json
{
  "text": "I am a developer who likes to code stuff and make websites."
}
```

**Response** (200):
```json
{
  "text": "I am a passionate full-stack developer specializing in creating innovative web applications. With expertise in modern frameworks and best practices, I deliver high-quality solutions that exceed client expectations."
}
```

**Errors**:
- `400`: AI not configured (missing API key)
- `500`: OpenAI API error

**Example Usage**:
```javascript
// Refine bio
const response = await axios.post('/api/portfolios/ai/refine', {
  text: userBio
}, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

const refinedBio = response.data.text;
```

---

## Error Codes

### HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request succeeded |
| 400 | Bad Request | Invalid input or missing required fields |
| 401 | Unauthorized | Invalid or missing authentication token |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error occurred |

### Error Response Format

All errors return JSON in this format:

```json
{
  "message": "Human-readable error message",
  "error": "Technical error details (dev mode only)"
}
```

**Examples**:

```json
// 404 Not Found
{
  "message": "Portfolio not found"
}

// 400 Bad Request
{
  "message": "Validation error",
  "errors": [
    "Name is required",
    "Email must be valid"
  ]
}

// 500 Server Error
{
  "message": "Internal server error"
}
```

---

## Examples

### Complete Workflow Example

```javascript
// 1. Register user
const signupResponse = await axios.post('http://localhost:4000/api/auth/signup', {
  name: 'John Doe',
  email: 'john@example.com',
  password: 'securePassword123'
});

const token = signupResponse.data.token;

// 2. Create portfolio
const portfolioResponse = await axios.post('http://localhost:4000/api/portfolios', {
  name: 'John Doe',
  role: 'Developer',
  about: 'I love coding',
  skills: ['JavaScript', 'React', 'Node.js'],
  projects: [],
  experience: [],
  education: [],
  contact: { email: 'john@example.com' },
  theme: { mode: 'light', primary: '#2563eb' }
}, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

const portfolioId = portfolioResponse.data._id;

// 3. Refine bio with AI
const aiResponse = await axios.post('http://localhost:4000/api/portfolios/ai/refine', {
  text: 'I love coding'
}, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

const refinedBio = aiResponse.data.text;

// 4. Update portfolio with refined bio
await axios.put(`http://localhost:4000/api/portfolios/${portfolioId}`, {
  about: refinedBio
}, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

// 5. Get all portfolios
const listResponse = await axios.get('http://localhost:4000/api/portfolios', {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

const portfolios = listResponse.data;

// 6. Get single portfolio
const singleResponse = await axios.get(`http://localhost:4000/api/portfolios/${portfolioId}`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

const portfolio = singleResponse.data;

// 7. Delete portfolio
await axios.delete(`http://localhost:4000/api/portfolios/${portfolioId}`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

### cURL Examples

```bash
# Health check
curl http://localhost:4000/api/health

# Register
curl -X POST http://localhost:4000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"test123"}'

# Create portfolio (with token)
curl -X POST http://localhost:4000/api/portfolios \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"name":"John Doe","role":"Developer","about":"Bio here"}'

# List portfolios
curl http://localhost:4000/api/portfolios \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Get single portfolio
curl http://localhost:4000/api/portfolios/PORTFOLIO_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# AI refine
curl -X POST http://localhost:4000/api/portfolios/ai/refine \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"text":"I am a developer"}'

# Delete portfolio
curl -X DELETE http://localhost:4000/api/portfolios/PORTFOLIO_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Rate Limiting

**Current Status**: Not implemented

**Recommendation**: Implement rate limiting in production:

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## CORS Configuration

**Current Setup**: Allows all origins in development

**Production Recommendation**: Restrict to specific domains

```javascript
// server/index.js
const cors = require('cors');

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
```

---

## Testing the API

### Postman Collection

Import this JSON into Postman:

```json
{
  "info": {
    "name": "AI Portfolio Generator API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:4000/api/health"
      }
    },
    {
      "name": "Signup",
      "request": {
        "method": "POST",
        "url": "http://localhost:4000/api/auth/signup",
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test123\"}"
        }
      }
    },
    {
      "name": "Create Portfolio",
      "request": {
        "method": "POST",
        "url": "http://localhost:4000/api/portfolios",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{token}}"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"John Doe\",\"role\":\"Developer\"}"
        }
      }
    }
  ]
}
```

---

**Last Updated**: February 2, 2026  
**API Version**: 1.0.0
