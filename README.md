# 📚 Library Management System (MERN)

A full-stack **Library Management System** built with the **MERN stack** (MongoDB, Express, React, Node.js) for managing books, users, and borrowing workflows with role-based access.

This project includes:
- 🎨 A React + Vite frontend with Redux state management
- ⚙️ An Express + MongoDB backend API
- 🔐 Cookie-based JWT authentication
- 👥 Role support for **Admin** and **User**
- 📧 OTP verification and password recovery via email
- ⏰ Scheduled background jobs for reminders and cleanup

---

## ✨ Features

### 👤 Authentication & Account Management
- User registration with OTP email verification
- Login/logout with HTTP-only JWT cookie
- Fetch current logged-in user (`/auth/me`)
- Forgot password flow with reset link email
- Reset password and update password flows

### 🛡️ Roles & Permissions
- **User**:
  - View dashboard
  - View books
  - View personal borrowed/returned books
- **Admin**:
  - Everything User can access
  - Add/delete books
  - Record book borrowing and return
  - View all registered users
  - View borrowed/overdue catalog
  - Add new admins with avatar upload to Cloudinary

### 📖 Book & Borrowing Management
- Add, list, and delete books
- Track quantity and availability
- Record a borrow event with due date (7 days)
- Return a borrowed book and auto-calculate fine if overdue
- Store borrow history with return status

### 📩 Background Services (Cron)
- Every 30 minutes: notify overdue borrowers via email
- Every 5 minutes: remove stale unverified accounts (older than 30 min)

---

## 🧱 Tech Stack

### Frontend (`client/`)
- React 19 + Vite
- Redux Toolkit + React Redux
- React Router
- Axios
- Tailwind CSS
- React Toastify
- Chart.js + react-chartjs-2

### Backend (`server/`)
- Node.js + Express
- MongoDB + Mongoose
- JWT + cookie-parser
- bcrypt
- Nodemailer
- node-cron
- Cloudinary
- express-fileupload

---

## 📂 Project Structure

```text
client/
  src/
    components/      # dashboards, tables, admin/user views
    pages/           # auth and entry pages
    layout/          # sidebar + header
    popups/          # modal actions (add book, return book, settings, etc.)
    store/           # redux store and slices
server/
  controllers/       # request handlers
  models/            # mongoose schemas
  routes/            # API route modules
  middlewares/       # auth, error, async wrapper
  services/          # cron jobs
  utils/             # token/email/fine helpers
  database/          # DB connection
```

---

## 🔁 Core Workflows

### 1. 🆕 Registration + OTP Verification
1. User submits `name`, `email`, `password`
2. Backend creates a non-verified user and generates a 5-digit OTP
3. OTP is emailed to the user
4. User verifies OTP to activate account

### 2. 🔐 Login
1. User logs in with email/password
2. Backend validates credentials and sets a JWT cookie (`token`)
3. Frontend fetches profile via `/auth/me`

### 3. 📚 Borrow Book (Admin-driven in current implementation)
1. Admin selects a book and user email
2. System validates user, stock, and duplicate borrow status
3. Quantity decreases and a borrow record is created
4. Due date is set to 7 days from borrow time

### 4. ↩️ Return Book
1. Admin/User triggers return with user email + book ID
2. Quantity increments
3. Borrow record is marked with `returnDate`
4. Fine is computed for overdue duration

---

## 🧠 Data Model Overview

### `User`
- `name`, `email`, `password`
- `role`: `Admin` | `User`
- `accountVerified`
- `borrowedBooks[]` with return flags and due dates
- OTP + reset password tokens
- optional avatar (for admins)

### `Book`
- `title`, `author`, `description`
- `price`, `quantity`, `availability`

### `Borrow`
- embedded user snapshot (`id`, `name`, `email`)
- `book`, `price`, `borrowDate`, `dueDate`, `returnDate`
- `fine`, `notified`

---

## 🔌 API Endpoints

Base URL: `http://localhost:4000/api/v1`

### Auth
- `POST /auth/register`
- `POST /auth/verify-otp`
- `POST /auth/login`
- `GET /auth/logout`
- `GET /auth/me`
- `POST /auth/password/forgot`
- `PUT /auth/password/reset/:token`
- `PUT /auth/password/update`

### Books
- `POST /book/admin/add` (Admin)
- `GET /book/all` (Authenticated)
- `DELETE /book/delete/:id` (Admin)

### Borrow
- `POST /borrow/record-borrow-book/:id` (Admin/User)
- `GET /borrow/borrowed-books-by-users` (Admin)
- `GET /borrow/my-borrowed-books` (Authenticated)
- `PUT /borrow/return-borrowed-book/:bookId` (Admin/User)

### Users
- `GET /user/all` (Admin)
- `POST /user/add/new-admin` (Admin)

---

## ⚙️ Local Setup

## 1. Clone

```bash
git clone https://github.com/Neelesh-jatav/Library-Management-System-MERN.git
cd "Library Management System"
```

## 2. Install Dependencies

```bash
cd server
npm install

cd ../client
npm install
```

## 3. Configure Environment

Create `server/config/config.env` and define your environment variables.

Example template:

```env
PORT=4000
FRONTEND_URL=http://localhost:5173

MONGO_URI=mongodb://127.0.0.1:27017

SMTP_HOST=smtp.gmail.com
SMTP_SERVICE=gmail
SMTP_PORT=465
SMTP_MAIL=your-email@example.com
SMTP_PASSWORD=your-app-password

JWT_SECRET_KEY=your-very-strong-secret
JWT_EXPIRE=3d
COOKIE_EXPIRE=3

CLOUDINARY_CLIENT_NAME=your-cloudinary-cloud-name
CLOUDINARY_CLIENT_API=your-cloudinary-api-key
CLOUDINARY_CLIENT_SECRET=your-cloudinary-api-secret
```

## 4. Run the App

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

Frontend URL: `http://localhost:5173`
Backend URL: `http://localhost:4000`

---

## 🔒 Security Notes

- Use strong secrets in production (`JWT_SECRET_KEY`, SMTP, Cloudinary)
- Never commit real credentials to Git
- Use environment-specific CORS origins
- Consider adding rate limiting and request validation for production

---

## 🧪 Current Gaps / Improvements You Can Add

- ✅ Add automated tests (unit + integration + e2e)
- ✅ Add API validation middleware (e.g., Zod/Joi/express-validator)
- ✅ Add pagination/filtering/sorting for large datasets
- ✅ Add Docker support and CI/CD pipeline
- ✅ Add RBAC hardening and audit logs
- ✅ Improve error consistency and client-side handling

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

---

## 📜 License

This project is currently unlicensed in the repository metadata. Add a `LICENSE` file if you want open-source distribution terms.

---

## 🙌 Acknowledgement

Built with MERN and a lot of care to simplify digital library workflows for admins and readers.
