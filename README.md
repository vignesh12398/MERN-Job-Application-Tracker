# MERN Job Application Tracker

A full-stack MERN application designed to help users track, organize, and manage job applications throughout the recruitment process.

## Live Demo

- **Frontend:** https://job-tracker-frontend-7iy3.onrender.com/
- **Backend API:** https://job-tracker-api-kblm.onrender.com/
- **GitHub Repository:** https://github.com/vignesh12398/MERN-Job-Application-Tracker
## Architecture
[![Architecture diagram of vignesh12398/mern-job-application-tracker](https://gitdiagram.com/vignesh12398/mern-job-application-tracker/diagram.png)](https://gitdiagram.com/vignesh12398/mern-job-application-tracker?utm_source=readme&utm_medium=picture)

The architecture diagram illustrates the interaction between the React frontend, Express backend, and MongoDB database, including the major application components and data flow.

## Features

### Application Management
- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search applications by company name or job role.
- Filter applications by application status.

### Dashboard and Analytics
- Dashboard displaying total applications and status-based statistics.
- Application status distribution chart.
- Recent applications overview.
- Follow-up reminders for applications due today or overdue.
- Optional follow-up date for each application.

### Additional Features
- Form validation and error handling.
- Success messages for add, update, and delete operations.
- MongoDB persistence.
- Responsive dashboard layout.

## Tech Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS
- Recharts

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Testing**
- Node.js built-in test runner
- Thunder Client for manual API testing

## Project Structure

```text
MERN-Job-Application-Tracker/
├── client/
│   └── src/
│       ├── components/
│       │   ├── Sidebar.jsx
│       │   ├── StatCard.jsx
│       │   └── StatusChart.jsx
│       ├── services/
│       │   └── applicationService.js
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   │   └── applicationModel.test.js
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/vignesh12398/MERN-Job-Application-Tracker.git
cd MERN-Job-Application-Tracker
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

The backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open a separate terminal from the project root:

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
- Application status is restricted to supported values.
- Invalid application IDs are handled by the backend.
- API errors return appropriate HTTP status codes and messages.
- Follow-up dates are optional.

## Running Tests

From the `server` directory:

```bash
npm test
```

The current test suite contains 8 model validation tests covering required fields, length restrictions, and valid application statuses.

CRUD operations and API error scenarios were also manually verified using Thunder Client.

## Code0 Development Activities

Code0 was used during four development activities:

1. **Architecture and Initial Code Review** – Reviewed the project structure, component organization, and overall application architecture.

2. **Backend Validation and Error-Handling Review** – Reviewed API validation, error handling, and backend controller logic.

3. **Frontend Review and Improvement Suggestions** – Reviewed React components, API integration, form handling, and user interface improvements.

4. **Testing and Quality Review** – Reviewed CRUD operations, input validation, security considerations, and test coverage.

Suggestions from Code0 were manually evaluated and independently verified before implementation. False positives were identified through manual API testing.

## Limitations

- Authentication and user-specific accounts are not implemented.
- Applications are stored in a shared database rather than separated by user.
- The application currently requires local environment configuration.
- Automated API integration tests and frontend component tests are not yet implemented.


## Future Improvements

- User authentication and user-specific application management.
- Pagination for larger application lists.
- Additional automated API integration tests.
- Frontend component testing.
- Improved security with restricted CORS policies and production environment hardening.
- Performance optimization for larger datasets.

## Author

Developed as a full-stack MERN application as part of a software development internship assessment.

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Applications
![Applications](screenshots/applications.png)

### Follow-up Reminders
![Follow-up Reminders](screenshots/follow-ups.png)
