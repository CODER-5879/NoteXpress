
# NoteXpress - Waterfall SDLC Model

This document outlines the conceptual application of the Waterfall Software Development Life Cycle (SDLC) model for the development of the NoteXpress project.

### 1. System and Software Requirements

This initial phase involved gathering and analyzing all user requirements.

- **Objective:** Create a note-sharing web application with three distinct user roles (Student, Teacher, Admin).
- **Functional Requirements:**
    - **Users:** Must be able to register (as Student or Teacher) and log in. Passwords must be hashed.
    - **Students:** Can upload PDF notes. They can view the status of their uploads (Pending, Approved, Rejected).
    - **Teachers:** Can view a list of all pending notes and either approve or reject them.
    - **Admins:** Can view all users and all notes in the system.
    - **Public:** Anyone can view notes that have been approved.
- **Technical Requirements:**
    - **Frontend:** React with Tailwind CSS.
    - **Backend:** PHP with a MySQL database.
    - **Authentication:** Session-based.
    - **File Storage:** Uploaded notes must be stored in an `uploads` folder on the server.
- **UI/UX:** The user interface must be clean, modern, and simple.

### 2. Analysis & Design

Based on the requirements, the system architecture and design were planned.

- **Database Design:**
    - `users` table schema defined with columns: `id`, `name`, `email`, `password`, `role`, `createdAt`.
    - `notes` table schema defined with columns: `id`, `userId`, `subject`, `topic`, `fileName`, `filePath`, `status`, `createdAt`.
    - Relationship established via `notes.userId` as a foreign key to `users.id`.

- **Backend API Design:**
    - RESTful API endpoints were designed for each function:
        - `POST /api/register.php`: Handle new user registration.
        - `POST /api/login.php`: Authenticate users and create a session.
        - `POST /api/logout.php`: Destroy the session.
        - `GET /api/session.php`: Check current user session.
        - `GET /api/notes.php?action=get_approved`: Fetch public notes.
        - `POST /api/notes.php?action=upload`: Handle student note uploads.
        - `GET /api/notes.php?action=get_pending`: Fetch notes for teacher review.
        - `POST /api/notes.php?action=update_status`: Update note status.
        - And other endpoints for admin and student-specific data.

- **Frontend Architecture Design:**
    - Component-based architecture using React.
    - Key components identified: `Layout`, `NoteCard`, `HomePage`, `LoginPage`, `RegisterPage`, and role-specific `Dashboard` pages.
    - State management handled via React Context (`useAuth`) for global authentication state.
    - Routing managed by `react-router-dom`.

### 3. Implementation

This is the coding phase where the designed architecture was brought to life.

- **Backend Development:** PHP scripts were written to connect to the database, handle API requests, manage sessions, hash passwords, and process file uploads.
- **Database Creation:** The SQL script was written to create the `users` and `notes` tables and insert the default admin user.
- **Frontend Development:** React components were built and styled with Tailwind CSS. Services were created to communicate with the PHP backend API, replacing the initial mocked data.

### 4. Testing

After implementation, the application is conceptually tested to ensure it meets requirements.

- **Unit Testing:** Individual components and functions (e.g., password hashing, database connection) would be tested.
- **Integration Testing:** The interaction between the frontend and backend would be tested (e.g., testing the full login flow from UI to database).
- **System Testing:** The application as a whole would be tested to ensure all features work as expected (e.g., a student uploads a note, a teacher approves it, and it appears on the public home page).
- **User Acceptance Testing (UAT):** A final check to validate that the application meets all the user's requirements from Phase 1.

### 5. Deployment

Once testing is complete, the application is deployed to a live environment.

- **Backend:** The PHP files and `uploads` directory are deployed to a web server with PHP and MySQL installed (e.g., Apache, Nginx). The `uploads` directory permissions must be set to allow writes.
- **Database:** The SQL script is executed on the MySQL server to set up the database.
- **Frontend:** The React application is built into static HTML, CSS, and JS files, which are then served by the web server.

### 6. Maintenance

The final phase involves ongoing support and improvement of the application.

- **Bug Fixes:** Addressing any issues discovered by users after deployment.
- **Updates:** Adding new features or updating existing ones based on user feedback.
- **Security:** Regularly updating dependencies and server software to patch security vulnerabilities.
