# OpenJob RESTful API

RESTful API backend untuk aplikasi rekrutmen kerja berbasis Node.js, Express.js, dan PostgreSQL.

Project ini dibuat untuk memenuhi submission Back-End Developer dengan fitur:

- Authentication & Authorization JWT
- Refresh Token
- PostgreSQL Database
- Database Migration
- CRUD Jobs
- CRUD Companies
- CRUD Categories
- Applications System
- Bookmark Jobs
- Profile Endpoint
- Validation dengan Joi
- Middleware Auth
- Error Handling Middleware
- Relational Database
- Search Query
- ERD

---

# Nama Folder Project

```bash
openjob-api
```

---

# Tech Stack

- Node.js
- Express.js
- PostgreSQL
- node-pg-migrate
- JWT Authentication
- Joi Validation
- bcrypt
- nanoid

---

# Project Structure

```bash
.
├── migrations
├── package.json
├── package-lock.json
└── src
    ├── exceptions
    ├── middlewares
    ├── routes
    ├── security
    ├── server
    ├── services
    └── utils
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/USERNAME/openjob-api.git
```

## 2. Masuk ke Folder Project

```bash
cd openjob-api
```

## 3. Install Dependencies

```bash
npm install
```

---

# Environment Variables

Buat file:

```bash
.env
```

Isi:

```env
HOST=localhost
PORT=3000

PGUSER=postgres
PGPASSWORD=yourpassword
PGDATABASE=openjob_db
PGHOST=localhost
PGPORT=5432

ACCESS_TOKEN_KEY=youraccesstokensecret
REFRESH_TOKEN_KEY=yourrefreshtokensecret
```

---

# Database Migration

## Run Migration

```bash
npx node-pg-migrate up
```

## Create Migration

```bash
npx node-pg-migrate create migration-name
```

---

# Run Server

## Development Mode

```bash
npm run start:dev
```

Server akan berjalan di:

```bash
http://localhost:3000
```

---

# API Features

## Authentication

- Register User
- Login User
- Refresh Token
- Logout

## Companies

- Create Company
- Get Companies
- Update Company
- Delete Company

## Categories

- Create Category
- Get Categories
- Update Category
- Delete Category

## Jobs

- Create Job
- Get Jobs
- Search Jobs
- Update Job
- Delete Job

## Applications

- Apply Job
- Get Applications
- Update Application Status
- Delete Application

## Bookmarks

- Add Bookmark
- Get Bookmark
- Delete Bookmark

## Profile

- Get My Profile
- Get My Applications
- Get My Bookmarks

---

# Search Query

## Search by Title

```bash
GET /jobs?title=backend
```

## Search by Company Name

```bash
GET /jobs?company-name=google
```

---

# Authentication

Protected endpoints menggunakan:

```bash
Authorization: Bearer <access_token>
```

---

# ERD

ERD project:

```bash
ERD-OpenJob-versi-1.png
```

---

# API Testing

Testing menggunakan:

- Postman Collection
- Postman Environment

---

# Author

Nama: YOUR_NAME

GitHub:

```bash
https://github.com/YOUR_USERNAME
```

---

# License

This project is licensed for educational purposes.
