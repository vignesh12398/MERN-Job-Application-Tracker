# MERN Job Application Tracker

A full-stack web application to track and manage job applications throughout the recruitment process.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search applications by company name or job role.
- Filter applications by application status.
- Dashboard displaying application statistics.
- Form validation and error handling.
- Success messages for add, update, and delete operations.
- MongoDB persistence.

## Tech Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Testing**
- Node.js built-in test runner
- Thunder Client for API testing

## Project Structure

```text
Frigga-Assessment/
├── client/
│   └── src/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Frigga-Assessment
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.

### 3. Frontend Setup

Open a separate terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api/applications
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Fetch all applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Application Statuses

- Applied
- Assessment
- Interview
- Selected
- Rejected

## Validation and Error Handling

- Company name and job role are required.
- Company name and job role must contain at least 2 characters.
- Company name and job role have a maximum length of 100 characters.
- Notes have a maximum length of 1000 characters.
- Application status is restricted to the supported values.
- Invalid application IDs are handled by the backend.
- API errors return appropriate HTTP status codes and messages.

## Running Tests

From the `server` directory:

```bash
npm test
```

The current test suite validates the application model, including required fields, length restrictions, and valid application statuses.

## Code0 Development Activities

Code0 was used for four development activities:

1. **Architecture and Initial Code Review** – Reviewed the project structure, component organization, and overall application architecture.

2. **Backend Validation and Error-Handling Review** – Reviewed API validation, error handling, and backend controller logic.

3. **Frontend Review and Improvement Suggestions** – Reviewed the React components, API integration, form handling, and user interface.

4. **Testing and Quality Review** – Reviewed CRUD operations, input validation, security considerations, and test coverage.

Suggestions from Code0 were manually evaluated and independently verified before implementation. False positives were identified through manual API testing.

## Limitations

- Authentication and user-specific accounts are not implemented.
- Applications are stored in a shared database rather than separated by user.
- The application currently runs locally and requires environment configuration.

## Future Improvements

- User authentication.
- Pagination for larger application lists.
- Deployment and production configuration.
- Additional automated API integration tests.

## Author

Developed as a full-stack MERN application as part of a software development internship assessment.