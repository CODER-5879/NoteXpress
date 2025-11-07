
# NoteXpress - Full Stack Note Sharing App

NoteXpress is a full-stack note-sharing web application built with React, Tailwind CSS, PHP, and MySQL. It's designed for educational environments where students can share notes, teachers can moderate them, and administrators can oversee the platform.

## Features

- **Role-Based Access Control:** Three user roles: Student, Teacher, and Admin.
- **User Authentication:** Secure registration and login system using PHP sessions and hashed passwords.
- **Note Management:**
    - **Students:** Can upload PDF notes, which are initially set to 'PENDING'.
    - **Teachers:** Can view all pending notes and either 'APPROVE' or 'REJECT' them.
    - **Public:** Only 'APPROVED' notes are visible on the homepage to all visitors.
- **Admin Panel:** Admins have a dashboard to view all registered users and all notes in the system.
- **Modern UI:** Clean, responsive, and elegant user interface built with Tailwind CSS.

## Tech Stack

- **Frontend:** React, React Router, Tailwind CSS
- **Backend:** PHP
- **Database:** MySQL
- **SDLC Model:** Conceptually follows the Waterfall model.

## Project Setup

To run this project locally, you will need a local server environment that supports PHP and MySQL (e.g., XAMPP, WAMP, MAMP, or a Docker setup).

### 1. Database Setup

1.  Open your MySQL database management tool (like phpMyAdmin).
2.  Create a new database. You can name it `notexpress_db`.
3.  Import the `database.sql` file into your newly created database. This will create the `users` and `notes` tables and insert the default admin user.

    - **Default Admin Credentials:**
    - **Email:** `admin@example.com`
    - **Password:** `password`

### 2. Backend Setup

1.  Place the contents of the `backend` folder into your web server's root directory (e.g., `htdocs` in XAMPP).
2.  **Configure Database Connection:**
    - Open `backend/config/database.php`.
    - Update the database credentials (`DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`) to match your local environment setup.
3.  **Create Uploads Directory:**
    - Ensure the `backend/uploads` directory exists.
    - Make sure your web server has **write permissions** for this directory, as this is where uploaded PDF files will be stored.

### 3. Frontend Setup

1.  You need Node.js and npm (or yarn) installed on your machine.
2.  Navigate to the `frontend` directory in your terminal:
    ```bash
    cd frontend
    ```
3.  Install the necessary dependencies:
    ```bash
    npm install
    ```
4.  **Configure API URL:**
    - By default, the frontend assumes the PHP backend is running at `http://localhost/backend`. If your backend is at a different URL (e.g., you are not using the root `htdocs` directory), you may need to update the API endpoint URLs in `frontend/src/services/authService.ts` and `frontend/src/services/noteService.ts`.
5.  Start the React development server:
    ```bash
    npm run dev
    ```
6.  Open your browser and navigate to the URL provided by the development server (usually `http://localhost:5173`).

You should now have the full application running locally!
