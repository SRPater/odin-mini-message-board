# Mini Message Board

A basic Express-based message board application built as part of The Odin Project curriculum. This project demonstrates the use of Node.js, Express, EJS templating, and handling form data with POST requests.

## Features

- View a list of messages from a mock "database" (array).
- Add new messages via a dedicated form.
- View individual message details using dynamic routing.
- Styled with modern CSS.

## Technologies used

- **Node.js**: JavaScript runtime.
- **Express**: Web framework.
- **EJS**: Embedded JavaScript templates.
- **ES Modules**: Modern JavaScript module system.

## Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd odin-mini-message-board
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   node app.js
   ```

4. **View in browser:**
   Navigate to `http://localhost:3000`.

## Lessons Learned

- Setting up an Express server from scratch.
- Using `import.meta.dirname` for path resolution in ES Modules.
- Passing data to EJS templates.
- Handling `POST` requests and parsing form data with `express.urlencoded`.
- Implementing dynamic routes with URL parameters (e.g., `/message/:id`).
