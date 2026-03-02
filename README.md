# 📌Microservices System - CTSE Lab 5

## Architecture
- Item Service (Spring Boot)
- Order Service (Node.js + Express)
- Payment Service (Spring Boot)
- API Gateway (Spring Cloud Gateway)


##  Repository Structure
microservices-lab5/
│
├── item-service/
├── order-service/
├── payment-service/
├── api-gateway/
├── docker-compose.yml
├── Microservices Lab.postman_collection.json
└── README.md

## 🏗️ System Architecture
Client (Postman / Browser)  
            ↓  
API Gateway (Port 8080)  
            ↓  
- Item Service (Port 8081)  
- Order Service (Port 8082)  
- Payment Service (Port 8083)

## 🚀How to Run

docker-compose build
docker-compose up

## 🧪 API Testing
Postman collection included:
Microservices Lab.postman_collection.json

All services communicate through the API Gateway on port 8080.
The collection contains:
- All GET endpoints
- All POST endpoints
- Sample request bodies
- Successful response validations


## 📡 Available API Endpoints (Access via Gateway – Port 8080)

### Item Service
- GET    /items
- POST   /items
- GET    /items/{id}

### Order Service
- GET    /orders
- POST   /orders
- GET    /orders/{id}

### Payment Service
- GET    /payments
- POST   /payments/process
- GET    /payments/{id}

All endpoints must be accessed through:
http://localhost:8080

Example:
GET http://localhost:8080/items

To test:
1. Import the collection into Postman
2. Start Docker containers
3. Execute requests via API Gateway (Port 8080)

## 👨‍💻 Author

Student Name: Nimla Samadinee
Module: SE4010  
Lab: Microservices – Build · Dockerize · Deploy · Test
