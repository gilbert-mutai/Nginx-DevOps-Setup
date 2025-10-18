# Node.js Application with Nginx Load Balancer and HTTPS (Dockerized)

This project demonstrates a **Dockerized Node.js application** running across **three replicas (App1, App2, App3)** behind an **Nginx load balancer** configured as both a **reverse proxy** and an **HTTPS enforcer** using a **self-signed SSL certificate**.

---

## Project Overview

The setup simulates a production-grade environment with:

- **Three Node.js app containers** running on ports `3001`, `3002`, and `3003`
- **Nginx** acting as:
  - A **load balancer** that distributes incoming requests evenly across the three app containers  
  - A **reverse proxy** that forwards client requests to backend servers  
  - An **SSL terminator** that handles **HTTPS** and redirects all HTTP traffic to HTTPS automatically  

---

## Architecture

```
                    ┌──────────────────────┐
                    │     Client (Browser) │
                    └──────────┬───────────┘
                               │
                     HTTPS (Port 443) │ HTTP (Redirect)
                               │
                    ┌──────────▼───────────┐
                    │       Nginx          │
                    │ (Load Balancer + SSL)│
                    └──────────┬───────────┘
                ┌──────────────┼──────────────┐
                │              │              │
         ┌──────▼──────┐ ┌────▼──────┐ ┌─────▼──────┐
         │  App1:3001  │ │ App2:3002 │ │ App3:3003  │
         │ (Node.js)   │ │ (Node.js) │ │ (Node.js)  │
         └─────────────┘ └───────────┘ └────────────┘
```

---

## Components

### 1. **Node.js Application**
Each container runs a lightweight Express.js app serving static files and responding to requests.  
Each app is uniquely identified using the environment variable `APP_NAME` (e.g., `App1`, `App2`, `App3`).

### 2. **Nginx Load Balancer**
Handles:
- **Round-robin load balancing**
- **Reverse proxying** to backend apps
- **Automatic HTTP → HTTPS redirect**
- **SSL termination** using a self-signed certificate (`cert.pem` and `key.pem`)

---

## Docker Setup

### Build and Run
```bash
docker-compose up --build -d
```

### Check Running Containers
```bash
docker ps
```

### View Logs
```bash
docker logs <container_id>
```

### Stop Containers
```bash
docker-compose down
```

---

## Access the Application

Once everything is running:

- Open your browser and visit:  
  **https://localhost**  
  (Accept the self-signed certificate warning)

- Every refresh should serve responses from a different app replica:
  ```
  Application-1 is listening on port 3000
  Application-2 is listening on port 3000
  Application-3 is listening on port 3000
  ```

---

## HTTPS Setup (Self-Signed Certificate)

You generated a local self-signed certificate to enable HTTPS and automatic redirection from HTTP:

```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout key.pem -out cert.pem
```

Nginx uses these certificates to handle secure communication.

---

## Directory Structure

```
nginx-devops-setup/
├── public/
│   └── index.html
├── app.js
├── Dockerfile
├── docker-compose.yml
├── nginx/
│   ├── cert.pem
│   ├── key.pem
│   └── nginx.conf
└── README.md
```

---

## Key Learnings

- Setting up **multi-container environments** with Docker Compose  
- Implementing **load balancing** and **reverse proxying** using Nginx  
- Configuring **HTTPS** with **self-signed SSL certificates**  
- Running multiple Node.js instances behind a single entry point  

---

## Cleanup

To stop and remove everything:
```bash
docker-compose down -v
```

---

## Author

**Gilbert Mutai**  
Cloud & DevOps Engineer | Automation Enthusiast  
 Passionate about scalable, automated infrastructure and distributed systems.  
