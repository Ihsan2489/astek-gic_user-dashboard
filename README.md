User Dashboard – Micro Frontend Simulation

This project is a React + TypeScript application that simulates a micro-frontend architecture with a shell and two independent modules:
	1.	User List Micro-Frontend
	2.	User Details Micro-Frontend

It uses Ant Design, React Router, Jest + React Testing Library, and the JSONPlaceholder API.

User Dashboard – Micro Frontend Simulation

This project is a React + TypeScript application that simulates a micro-frontend architecture with a shell and two independent modules:
	1.	User List Micro-Frontend
	2.	User Details Micro-Frontend

It uses Ant Design, React Router, Jest + React Testing Library, and the JSONPlaceholder API.

🚀 Features

1. Micro Frontend Architecture

This app simulates a micro-frontend structure inside a single React repo:
	•	Shell MF – Provides layout and routing
	•	User List MF – Displays and manages user listing
	•	User Details MF – Displays and edits individual user info
	•	Shared Layer – API, hooks, and communication logic

2. User List Module
	•	Fetches users from https://jsonplaceholder.typicode.com/users
	•	Displays users in an Ant Design table
	•	Includes:
	•	Search (with debounce)
	•	Pagination
	•	Row click navigation to details

3. User Details Module
	•	Displays user information
	•	Editable form fields:
	•	Name
	•	Username
	•	Email
	•	Phone
	•	Website
	•	Validation (required fields + valid email)
	•	Local storage saving (client-side simulation of persistence)

4. Cross-Micro-Frontend Communication
	•	Uses React Context as a communication bus
	•	Selected user from the list is shared with the details module


src/
  micro-frontends/
    shell/             → App shell + router
    user-list/         → List & search UI
    user-details/      → User details + edit form

  shared/
    api/               → API calls (JSONPlaceholder)
    communication/     → Cross-MF state (UserContext)
    hooks/             → Custom shared hooks
    types/             → TypeScript models

  styles/              → Global SCSS styling

  📦 Tech Stack
	•	React 18
	•	TypeScript
	•	Ant Design
	•	React Router v6
	•	Axios
	•	Jest + React Testing Library
	•	SCSS


unzip user-dashboard.zip
cd user-dashboard

npm start

App runs on: http://localhost:3000