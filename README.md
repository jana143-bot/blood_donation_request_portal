# HopeLife Portal — Blood Donation Request Portal

HopeLife Portal is a modern, responsive, and robust **Blood Donation Request Portal** built using **Node.js**, **Express**, and **EJS**. It allows users to submit emergency blood requests, validating information on both the client and server sides to ensure data integrity and user safety. The portal features a premium dark-themed design with smooth interactive micro-animations and a glassmorphism style.

---

## 🚀 Features

- **Modern & Premium UI/UX**: Crafted with a deep, modern HSL-based dark theme, clean typography, custom SVG icons, interactive states, and glassmorphic card overlays.
- **Double-Layer Validation**:
  - **Client-Side (Interactive)**: Validates input fields dynamically prior to form submission, changing visual form group states (using `.has-error` styling), showing descriptive error messages, and automatically scrolling/focusing on the first invalid input.
  - **Server-Side (Express)**: Validates all request data. Restricts processing if client-side validation is bypassed, returning HTTP status `400` and rendering a clean error presentation page.
- **Dynamic Views**:
  - **Request Page (`index.ejs`)**: A clean grid form dividing requester information, patient & hospital details, and urgency levels.
  - **Success Summary Page (`success.ejs`)**: Displays a neat breakdown of the request with custom urgency-colored badges for rapid assessment.
  - **Error Page (`error.ejs`)**: Lists specific issues encountered during submission.
- **In-Memory Data Storage**: Stores valid request objects in a runtime server-side storage array for testing/logging.

---

## 🛠️ Technology Stack

- **Backend**: Node.js & Express.js
- **Frontend (Templating)**: EJS (Embedded JavaScript Templates)
- **Styling**: Modern Vanilla CSS3 (Variables, Flexbox, Grid, Transitions)
- **Validation**: Vanilla JavaScript (Regular expressions for emails and phone numbers)

---

## 📂 Project Structure

```text
club-membership/
├── public/
│   └── style.css            # Global stylesheet (layout, theme variables, animation keyframes)
├── views/
│   ├── index.ejs            # Request form & client-side validation JS
│   ├── success.ejs          # Success confirmation & details summary view
│   └── error.ejs            # Server-side validation error list view
├── server.js                # Express app entry, routes, and server-side validation
├── package.json             # NPM dependencies (express, ejs) and launch scripts
└── README.md                # Project documentation
```

---

## 📋 Request Form Fields & Constraints

| Field Name | HTML Element / Type | Validation Rules / Format |
| :--- | :--- | :--- |
| **Full Name** | `text` | Required. Must not be empty or whitespace. |
| **Email Address** | `email` | Required. Must match standard email format (e.g., `user@domain.com`). |
| **Phone Number** | `tel` | Required. Must contain exactly **10 digits** (whitespace stripped). |
| **Required Blood Group** | `select` | Required. Must be one of: `A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`. |
| **Patient Name** | `text` | Required. Must not be empty. |
| **Hospital Name** | `text` | Required. Must not be empty. |
| **Hospital Location** | `text` | Required. Must not be empty. |
| **Required Units** | `number` | Required. Must be a valid integer greater than zero. |
| **Urgency Level** | `select` | Required. Must be one of: `Normal`, `Urgent`, `Critical`. |
| **Additional Notes** | `textarea` | Optional. Field for additional context (e.g., plasma, contact timing). |

---

## 💻 Local Setup & Installation

Follow these steps to run the application locally on your machine:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16.x or higher is recommended).

### 2. Install Dependencies
Open your terminal in the project directory and run:
```bash
npm install
```
This will install `express` and `ejs` dependencies.

### 3. Start the Server
Run the start script defined in `package.json`:
```bash
npm start
```
By default, the server runs on port **3000** (or the port defined by your environment environment variables).

### 4. Open the Web Application
Open your browser and navigate to:
```text
http://localhost:3000
```

---

## 🔮 Future Enhancements
- **Persistent Database**: Transition from in-memory array storage to a database like MongoDB or PostgreSQL to preserve request records across server restarts.
- **Notification Integration**: Implement Twilio (for SMS) and Nodemailer (for Email) to alert volunteer donors immediately.
- **Donor Match Dashboard**: A dashboard showing mapped locations of requests and nearby volunteer donors.
