# Contact Manager (Microservices Backend)

A **Contact Manager** backend application built with **Node.js**, **Express**, **MongoDB**, and **RabbitMQ**, following a **Microservices Architecture**.  
This project demonstrates inter-service communication using **HTTP proxy** and **message queues**.

---

## 🧱 Architecture Overview

The project consists of three main components:

### 1. API Gateway (Proxy)
- Port: `8000`  
- Forwards client requests to respective microservices using `express-http-proxy`  
- Routes:
  - `/api/contact` → Contact Service (Port `8001`)
  - `/api/user` → User Service (Port `8002`)

### 2. Contact Service
- Port: `8001`  
- Handles contact-related CRUD operations and favourites  
- Publishes events to User Service via RabbitMQ  
- JWT-protected routes

#### Routes:
- `GET /` → Get all contacts  
- `POST /` → Create new contact  
- `GET /:id` → Get contact by ID  
- `PUT /:id` → Update contact  
- `DELETE /:id` → Delete contact  
- `PUT /favourite` → Add to favourites  
- `DELETE /favourite/:id` → Remove from favourites  
- `POST /app-events` → Receive events from User Service  

### 3. User Service
- Port: `8002`  
- Handles user registration, login, and profile info  
- Subscribes to events from Contact Service via RabbitMQ

#### Routes:
- `POST /register` → Register user  
- `POST /login` → Login & get JWT token  
- `GET /profile` → User profile (JWT required)  
- `GET /favourite` → Get favourite contacts (JWT required)  
- `GET /current` → Current logged-in user  
- `POST /app-events` → Receive & process Contact events  

---

## ⚙️ Tech Stack

- Node.js & Express  
- MongoDB & Mongoose  
- JWT (Authentication)  
- RabbitMQ (Message Broker)  
- express-http-proxy (API Gateway)

---

## 🔁 Inter-Service Communication

### HTTP Events
- POST requests sent to `/app-events` endpoints between services.

### RabbitMQ Messaging
- Contact Service publishes:
  - `ADD_CONTACT`, `UPDATE_CONTACT`, `DELETE_CONTACT`
  - `ADD_TO_FAVOURITE`, `REMOVE_FROM_FAVOURITE`
- User Service subscribes and updates user data accordingly.

---

## 🚀 Setup Instructions

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd MS-Contact-Manager-NodeJS
