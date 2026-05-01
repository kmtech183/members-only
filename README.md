# 🎭 Members Only Clubhouse

An exclusive clubhouse application where members can write anonymous posts. Only club members can see who wrote each post, while outsiders can only read the stories and wonder who wrote them.

## ✨ Features

- **User Authentication** - Sign up, login, and logout functionality
- **Role-Based Access Control** - Three distinct user levels:
  - 🚪 **Guests** - Can only read message content (authors hidden)
  - 📝 **Members** - Can create posts AND see who wrote each message
  - 👑 **Admins** - Full access + ability to delete any message
- **Secret Club Access** - Join the club by entering a secret passcode
- **Admin Privileges** - Special secret code to become an admin
- **Beautiful UI** - Modern, responsive design with smooth animations
- **Secure** - Passwords hashed with bcrypt, session management with PostgreSQL

## 🛠️ Technology Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Passport.js** - Authentication
- **bcrypt** - Password hashing
- **express-validator** - Input validation

### Frontend

- **EJS** - Templating engine
- **CSS3** - Custom styling with modern design
- **express-ejs-layouts** - Layout management

### Development Tools

- **Nodemon** - Auto-reload during development
- **dotenv** - Environment variable management
- **connect-pg-simple** - PostgreSQL session store

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [PostgreSQL](https://www.postgresql.org/) (v12 or higher)
- [Git](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kmtech183/members-only.git
cd members-only
```
