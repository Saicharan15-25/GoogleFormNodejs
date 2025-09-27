# Form Backend

This project is a Node.js backend application that handles form submissions and saves the data to a MySQL database.

## Project Structure

```
form-backend
├── src
│   ├── app.js               # Entry point of the application
│   ├── routes
│   │   └── form.js          # Routes for form submissions
│   ├── controllers
│   │   └── formController.js # Logic for handling form submissions
│   ├── models
│   │   └── db.js            # Database connection setup
│   └── types
│       └── index.js         # Data structure definitions
├── package.json              # NPM configuration file
└── README.md                 # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd form-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure the database:**
   - Update the database connection settings in `src/models/db.js` to match your MySQL configuration.

4. **Run the application:**
   ```bash
   npm start
   ```

## Usage

- The application exposes an endpoint for submitting form data. You can send a POST request to `/api/form` with the form details in the request body.
- The form data will be saved to the MySQL database.

## Dependencies

- Express: A web framework for Node.js
- MySQL: MySQL client for Node.js

## License

This project is licensed under the MIT License.