# CI/CD MERN Stack Project

A simple MERN Stack Task Management Application with an automated CI/CD pipeline using GitHub Actions, Render and Vercel.

## 1. Project Overview

This project is created to understand how to build and deploy a MERN Stack application and automate the testing and deployment process using CI/CD.

Users can add, view, update and delete tasks. The application uses MongoDB to store task data.

The main objective is to understand how code changes can be automatically tested and deployed whenever a developer pushes code to GitHub.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

### CI/CD and Deployment
- Git & GitHub
- GitHub Actions
- Render (Backend Deployment)
- Vercel (Frontend Deployment)

## 3. Project Features

- Add a new task.
- Display all tasks.
- Update an existing task.
- Delete a task.
- Store task data in MongoDB.
- REST API integration between frontend and backend.
- Automated backend tests.
- Automated frontend production build.
- Automated deployment after successful CI checks.

## 4. Project Folder Structure

```text
CI-CD-MERN-PROJECT/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── tests/
│   │   └── task.test.js
│   ├── utils/
│   │   └── taskValidation.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── api.js
│   ├── .gitignore
│   ├── vercel.json
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .gitignore
└── README.md
```

## 5. Backend Setup

First, created the backend folder and initialized Node.js:

```bash
cd backend
npm init -y
```

Installed the required dependencies:

```bash
npm install express mongoose dotenv cors
npm install -D nodemon
```

### Why these packages?

- Express: To create the backend server and REST APIs.
- Mongoose: To connect and interact with MongoDB.
- dotenv: To manage environment variables.
- CORS: To allow frontend and backend communication.
- Nodemon: To automatically restart the server during development.

Created `server.js` to configure Express, connect MongoDB and start the backend server.

Created Task model and task routes for CRUD operations.

## 6. Frontend Setup

Created React application using Vite:

```bash
npm create vite@latest frontend -- --template react
```

Installed dependencies:

```bash
cd frontend
npm install
npm install axios
```

Axios is used to send HTTP requests from React to the backend APIs.

Implemented task operations in `App.jsx` and configured the API base URL in `src/api.js`.

## 7. Backend Testing

Created a validation function in:

`backend/utils/taskValidation.js`

It checks whether the task title is a valid, non-empty string.

Created automated tests using Node.js built-in testing modules:

- `node:test`
- `node:assert`

Test cases include:

1. Valid task title.
2. Empty task title.
3. Undefined task title.

Run backend tests:

```bash
npm test
```

**Why automated testing?**

Testing helps identify problems before deployment and makes sure important functionality works as expected.

## 8. CI - Continuous Integration

Implemented CI using GitHub Actions.

Created this workflow file:

`.github/workflows/ci.yml`

The workflow automatically runs when code is pushed to the `main` branch or a pull request is created for `main`.

### Backend CI

1. Checkout repository code.
2. Setup Node.js.
3. Install dependencies using `npm ci`.
4. Run backend tests using `npm test`.

### Frontend CI

1. Checkout repository code.
2. Setup Node.js.
3. Install dependencies using `npm ci`.
4. Create production build using `npm run build`.

**Why CI?**

CI automatically checks backend tests and frontend build so that code problems can be identified before deployment.

## 9. CD - Continuous Deployment

Implemented automated deployment using GitHub Actions.

Deployment runs only when:

- Code is pushed to the `main` branch.
- Backend tests pass.
- Frontend build succeeds.

The deployment job uses:

```yaml
needs: [backend, frontend]
```

This ensures that deployment waits for both CI jobs to complete successfully.

### Backend Deployment - Render

Created a Web Service on Render and deployed the backend.

Disabled Render automatic deployment and configured a Render Deploy Hook.

GitHub Actions triggers the Render deployment using the Deploy Hook URL stored in GitHub Secrets.

### Frontend Deployment - Vercel

Deployed the React frontend on Vercel.

Disabled automatic Git deployments using `frontend/vercel.json`.

Linked the existing Vercel project using Vercel CLI and configured GitHub Secrets for deployment.

GitHub Actions builds and deploys the frontend using Vercel CLI.

**Why CD?**

CD automates the deployment process and reduces the need to manually deploy the application after every successful code change.

## 10. GitHub Secrets

Sensitive deployment credentials are stored in:

GitHub Repository → Settings → Secrets and variables → Actions

Configured secrets:

| Secret Name | Purpose |
|---|---|
| `RENDER_DEPLOY_HOOK_URL` | Trigger Render deployment |
| `VERCEL_TOKEN` | Authenticate with Vercel |
| `VERCEL_ORG_ID` | Identify Vercel account/team |
| `VERCEL_PROJECT_ID` | Identify Vercel project |

Secrets are not stored directly in the source code.

## 11. CI/CD Workflow

The complete workflow:

```text
Developer
    |
    v
Push Code to GitHub
    |
    v
GitHub Actions Triggered
    |
    v
Backend Tests
    |
    v
Frontend Build
    |
    v
Both Jobs Successful?
    |
    v
Deploy Application
    |
    |------> Backend on Render
    |
    |------> Frontend on Vercel
```

If backend tests or frontend build fail, the deployment job will not run.

## 12. Local Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start using the Vite development server.

## 13. Important CI/CD Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm ci` | Install dependencies using package-lock.json |
| `npm run dev` | Start development server |
| `npm start` | Start backend server |
| `npm test` | Run backend tests |
| `npm run build` | Create frontend production build |
| `git add .` | Stage changes |
| `git commit -m "message"` | Create commit |
| `git push origin main` | Push code to GitHub |

## 14. Deployment Links

- Frontend: YOUR_VERCEL_DEPLOYMENT_URL
- Backend: YOUR_RENDER_DEPLOYMENT_URL
- GitHub Repository: YOUR_GITHUB_REPOSITORY_URL

## 15. What I Learned

Through this project, I learned:

- How to create a basic MERN Stack application.
- How frontend communicates with backend APIs.
- How to create and test REST APIs.
- How to write simple automated tests.
- How GitHub Actions works.
- Difference between Continuous Integration and Continuous Deployment.
- How to configure CI workflows using YAML.
- How to deploy backend on Render.
- How to deploy frontend on Vercel.
- How to manage deployment credentials using GitHub Secrets.
- How to automate deployment after successful CI checks.

## Conclusion

This project helped me understand the complete development workflow of a MERN Stack application, from writing code and testing it to deploying it automatically using CI/CD.

**CI checks the code, and CD deploys the application after successful checks.**
