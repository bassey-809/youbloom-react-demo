# youbloom React Demo

A small React app built for the youbloom React Developer Intern technical task.
It has a phone number login, a searchable list of users from a public API, and a detail page for each user.

**Live demo:** https://youbloom-react-demo.vercel.app
**Test login number:** `+254712345678`

## Features

- **Login page** with phone number validation (country code required) and a mock login
- **Main page** that fetches users from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) and shows them as cards
- **Search bar** that filters users by name or email as you type
- **Detail page** for each user (contact, address and company) with a Back button
- **Loading and error states**, with a Retry button, on every page that fetches data
- **Protected routes**: the user list and detail pages can only be opened after logging in
- **Login state kept in localStorage**, so you stay logged in after refreshing
- **Responsive design** that works on phone and desktop
- **Unit tests** for the login page

## Tech stack

- React (functional components and Hooks)
- Vite
- React Router
- Context API for login state
- Plain CSS (no UI library)
- Vitest and React Testing Library for tests
- ESLint

## Getting started

You need [Node.js](https://nodejs.org/) installed (a recent LTS version, 20 or newer).

```bash
# 1. Clone the repository
git clone https://github.com/bassey-809/youbloom-react-demo.git
cd youbloom-react-demo

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open http://localhost:5173 and log in with `+254712345678`.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Runs the unit tests |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the app for production |
| `npm run preview` | Previews the production build locally |

## Project structure

```
src/
├── components/
│   ├── ProtectedRoute.jsx   # Redirects to Login if the user is not logged in
│   └── UserCard.jsx         # One user in the list, links to the detail page
├── context/
│   └── AuthContext.jsx      # Login state shared across the app (with localStorage)
├── pages/
│   ├── LoginPage.jsx        # Phone number login with validation
│   ├── LoginPage.test.jsx   # Unit tests for the login page
│   ├── MainPage.jsx         # User list with search, loading and error states
│   └── DetailPage.jsx       # Details for one user
├── services/
│   └── api.js               # Functions that fetch data from JSONPlaceholder
├── App.jsx                  # Routes
├── main.jsx                 # App entry point
├── index.css                # Global styles
└── setupTests.js            # Test setup
```

## How it works

- **Login:** the phone number must start with a country code (e.g. `+254`). Only `+254712345678` is accepted, as a mock login. Logging in saves `isLoggedIn` to localStorage through `AuthContext`.
- **Routing:** `/` is the login page, `/users` is the user list and `/users/:id` is the detail page. The last two are wrapped in `ProtectedRoute`.
- **Data:** `services/api.js` keeps all API calls in one place, so the pages only handle what to show.
- **Search:** the filtered list is calculated from the users and the search text each time the page renders, so it never goes out of sync.

## Author

Daniel Bassey · [GitHub](https://github.com/bassey-809) · [LinkedIn](https://www.linkedin.com/in/daniel-bassey-7583413b0)