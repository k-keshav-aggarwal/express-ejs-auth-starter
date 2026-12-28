# Express + EJS Auth Pages Starter

A minimal Express 5 + EJS MVC starter template with page routes for `Home`, `Login`, `SignIn`, `SignUp`, and `UserPage`.

## Tech Stack

- **Runtime:** Node.js (ESM `"type": "module"` / ES imports)
- **Framework:** Express `^5.1.0`
- **Templating:** EJS `^3.1.10`
- **Dev Server:** Nodemon `^3.1.10`

## Routes

| Method | Path | Handler |
| :--- | :--- | :--- |
| `GET` | `/` | `Home` |
| `GET` | `/Home` | `Home` |
| `GET` | `/Login` | `Login` |
| `GET` | `/SignIn` | `SignIn` |
| `GET` | `/SignUp` | `SignUp` |
| `GET` | `/UserPage` | `UserPage` |

## Repository Structure

```text
express-ejs-auth-starter/
├── controller/
│   └── usersControl.js
├── model/
│   └── userModel.js
├── views/
│   ├── HomePage.ejs
│   ├── Login.ejs
│   ├── UserPage.ejs
│   └── Login/
│       ├── SignIn.ejs
│       └── SignUp.ejs
├── index.js
├── package.json
└── README.md
```

## Setup & Run

```bash
npm install
npm start
```

The server listens on `http://localhost:8080`.
