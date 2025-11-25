# SecureDev Coffee

SecureDev Coffee is a multi-page educational web application that teaches developers about common web security vulnerabilities, specifically SQL Injection (SQLi) and Stored Cross-Site Scripting (XSS).

The application provides interactive, side-by-side demonstrations of vulnerable and secure coding patterns in a Node.js and Express environment.

## Features

- **SQL Injection Demo (`/sqli`)**: A side-by-side comparison of a login form vulnerable to SQLi and a secure one using parameterized queries.
- **XSS Demo (`/xss`)**: A comment/feedback section that demonstrates the difference between rendering raw user input (vulnerable to Stored XSS) and rendering sanitized input.

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Templating**: EJS

## Project Setup

### Prerequisites
- Node.js and npm installed.

### Installation & Setup

1.  **Clone the repository (or download the source code).**

2.  **Navigate to the project directory and install dependencies:**
    ```bash
    cd secure-dev-coffee
    npm install
    ```

3.  **Initialize the database:**
    This will create the `database/secure-coffee.db` file and populate it with the necessary tables and seed data.
    ```bash
    npm run init-db
    ```

4.  **Start the server:**
    ```bash
    npm start
    ```

5.  **Access the application:**
    Open your web browser and navigate to `http://localhost:3000`.

## Educational Notes

This application intentionally contains vulnerable code for educational purposes. **Do not use the vulnerable patterns demonstrated here in production applications.** The primary goal is to illustrate *how* these vulnerabilities work and *how* to prevent them using secure coding practices (e.g., parameterized queries, output escaping).
