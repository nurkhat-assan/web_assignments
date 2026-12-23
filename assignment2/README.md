# Assignment 2: Personal Portfolio Management System with Express.js

**Name:** Nurkhat Assan  
**Group:** SE-2514  

## Objective
Develop a backend REST API using Node.js and Express.js for managing personal portfolio profiles. The main focus is implementing MVC architecture, modular routing with `express.Router()`, custom middleware, and centralized error handling.

## Project Structure
```text
assignment2/
├── app.js
├── package.json
├── README.md
├── models/
│   └── profileModel.js
├── controllers/
│   └── profileController.js
├── routes/
│   └── profileRoutes.js
├── middleware/
│   ├── logger.js
│   └── validateProfile.js
└── screenshots/
```

## Setup and Installation
1. Open the project folder:
   ```bash
   cd assignment2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node app.js
   ```
   The server will run at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a specific profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## Implementation Steps & Postman Testing

### Step 1: Retrieve All Profiles (GET /api/profiles)
Sends a GET request to fetch all profiles stored in the model. Returns `200 OK` with a JSON array.
![GET All Profiles](screenshots/1-get-all.png)

### Step 2: Create a New Profile (POST /api/profiles)
Sends a POST request with a JSON body (`name`, `email`, `title`, `bio`). Passes through `validateProfile` middleware and returns `201 Created`.
![POST Create Profile](screenshots/2-post-create.png)

### Step 3: Retrieve Profile by ID (GET /api/profiles/:id)
Sends a GET request with a specific ID to retrieve one profile. Returns `200 OK`.
![GET Profile by ID](screenshots/3-get-by-id.png)

### Step 4: Update an Existing Profile (PUT /api/profiles/:id)
Sends a PUT request with updated fields. Passes through validation middleware and returns `200 OK` with the updated profile.
![PUT Update Profile](screenshots/4-put-update.png)

### Step 5: Delete a Profile (DELETE /api/profiles/:id)
Sends a DELETE request to remove a profile by ID. Returns `200 OK` with a confirmation message.
![DELETE Profile](screenshots/5-delete.png)

### Step 6: Validation Error Handling (400 Bad Request)
Sending a POST request with missing required fields is blocked by `validateProfile` middleware and returns `400 Bad Request`.
![400 Bad Request](screenshots/6-error-400.png)

### Step 7: Non-Existent Profile (404 Not Found)
Requesting an ID that does not exist returns `404 Not Found` with a JSON error message.
![404 Profile Not Found](screenshots/7-error-404-id.png)

### Step 8: Unknown Route (404 Not Found)
Requesting an undefined URL is caught by the 404 middleware in `app.js` and returns `404 Not Found`.
![404 Route Not Found](screenshots/8-error-404-route.png)

## Summary
In this assignment, I built a RESTful backend API using Express.js structured with the MVC pattern. Separating data (`models/`), request logic (`controllers/`), routing (`routes/`), and validation/logging (`middleware/`) kept `app.js` clean. Testing all valid and invalid requests in Postman confirmed that the endpoints, HTTP status codes, and JSON error handlers work properly.