# HW3 + HW4

This is the frontend (client side) of our framework ( React / Cypress ) and utilizes mui + axios library components for using the APIs from the backend.

npm audit:
*38 vulnerabilities (16 low, 7 moderate, 15 high)*

## HW5 New Changes
npm audit:
*68 vulnerabilities (5 low, 41 moderate, 20 high, 2 critical)*

- `Login.jsx`: new landing page that logs in through the Spring Boot backend and stores the returned JWT in session storage. An axios interceptor sends it with every `StudentTable` request.
- Sign Out: a button in `StudentTable` calls the logout handler in `Login`, which clears the JWT and sets `isAuthenticated` to `false`, returning to the login page.