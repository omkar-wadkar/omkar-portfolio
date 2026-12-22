# Omkar Wadkar - MERN Stack Portfolio

A full-stack portfolio website built with the MERN stack (MongoDB, Express, React, Node.js), TypeScript, and Tailwind CSS.

## Structure

- `client/` — React frontend (Vite, TypeScript, Tailwind CSS)
- `server/` — Node.js + Express backend (MongoDB, Mongoose)

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Install

```bash
npm run install:all
```

### Environment

Copy `server/.env.example` to `server/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
CLIENT_URL=http://localhost:5173
```

### Run (development)

```bash
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:5000

### Build client

```bash
npm run build:client
```
