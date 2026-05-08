# 🏋️ Fitness Tracker Application

A comprehensive microservices-based fitness tracking platform with AI-powered recommendations. Track your fitness activities, receive personalized suggestions, and achieve your health goals.

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.14-brightgreen)
![Java](https://img.shields.io/badge/Java-21-orange)
![React](https://img.shields.io/badge/React-19-blue)
![Spring Cloud](https://img.shields.io/badge/Spring%20Cloud-2025.0.2-green)

## 🌟 Features

- **Activity Tracking** - Log and monitor your fitness activities with detailed metrics
- **AI Recommendations** - Get personalized workout suggestions powered by AI
- **User Management** - Secure user authentication with OAuth2
- **Real-time Processing** - Event-driven architecture with Apache Kafka
- **Modern UI** - Beautiful React frontend with Material-UI

## 🏗️ Architecture

This application follows a **Microservices Architecture** pattern with the following components:

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend                           │
│              (React 19, Redux, Material-UI)                 │
└─────────────────────────┬───────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                    API Gateway (8080)                        │
│              (OAuth2, Routing, Load Balancing)              │
└──────┬──────────────┬──────────────┬──────────────┬─────────┘
       │              │              │              │
┌──────▼──────┐ ┌─────▼─────┐ ┌─────▼─────┐ ┌─────▼─────┐
│   Eureka    │ │  Config   │ │   User    │ │ Activity  │
│   Server    │ │  Server   │ │  Service  │ │  Service  │
│   (8761)    │ │  (8888)   │ │  (8081)   │ │  (8082)   │
└─────────────┘ └───────────┘ └─────┬─────┘ └─────┬─────┘
                                    │             │
                              ┌─────▼─────┐       │    ┌───────────┐
                              │   MySQL   │       └────►   Kafka   │
                              └───────────┘            └─────┬─────┘
                                                             │
                              ┌───────────┐            ┌─────▼─────┐
                              │  MongoDB  ◄────────────┤    AI     │
                              └───────────┘            │  Service  │
                                                       │  (8083)   │
                                                       └───────────┘
```

## 📦 Project Structure

```
FITNESS/
├── backend/
│   ├── eureka/           # Service Discovery Server
│   ├── configserver/     # Centralized Configuration
│   ├── gateway/          # API Gateway (OAuth2 & Routing)
│   ├── userservice/      # User Management (MySQL)
│   ├── activityservice/  # Activity Tracking (MongoDB + Kafka)
│   └── aiservice/        # AI Recommendations (MongoDB + Kafka)
└── fitness-frontend/     # React Single Page Application
```

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 21 | Runtime |
| Spring Boot | 3.5.14 | Application Framework |
| Spring Cloud | 2025.0.2 | Microservices Framework |
| Netflix Eureka | - | Service Discovery |
| Spring Cloud Gateway | - | API Gateway |
| Spring Cloud Config | - | Configuration Management |
| Spring Data JPA | - | MySQL ORM |
| Spring Data MongoDB | - | MongoDB ODM |
| Spring Kafka | - | Message Queue |
| OAuth2 Resource Server | - | Security |
| Lombok | - | Boilerplate Reduction |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI Framework |
| Vite | 8 | Build Tool |
| Redux Toolkit | 2.11 | State Management |
| Material-UI | 9 | Component Library |
| Axios | 1.16 | HTTP Client |
| React Router | 7 | Routing |
| OAuth2 PKCE | - | Authentication |

### Databases & Messaging
| Technology | Purpose |
|------------|---------|
| MySQL | User data storage |
| MongoDB | Activities & Recommendations |
| Apache Kafka | Event-driven messaging |

## 🚀 Getting Started

### Prerequisites

- Java 21
- Maven 3.8+
- Node.js 18+
- MySQL 8.0+
- MongoDB 6.0+
- Apache Kafka 3.0+
- OAuth2 Identity Provider (e.g., Keycloak, Auth0)

### Backend Setup

Start services in the following order:

#### 1. Eureka Server (Service Discovery)
```bash
cd backend/eureka
mvn spring-boot:run
```
📍 Runs on: http://localhost:8761

#### 2. Config Server
```bash
cd backend/configserver
mvn spring-boot:run
```
📍 Runs on: http://localhost:8888

#### 3. User Service
```bash
cd backend/userservice
mvn spring-boot:run
```
📍 Runs on: http://localhost:8081

#### 4. Activity Service
```bash
cd backend/activityservice
mvn spring-boot:run
```
📍 Runs on: http://localhost:8082

#### 5. AI Service
```bash
cd backend/aiservice
mvn spring-boot:run
```
📍 Runs on: http://localhost:8083

#### 6. API Gateway
```bash
cd backend/gateway
mvn spring-boot:run
```
📍 Runs on: http://localhost:8080

### Frontend Setup

```bash
cd fitness-frontend
npm install
npm run dev
```
📍 Runs on: http://localhost:5173

## 📡 API Endpoints

All API requests go through the Gateway at `http://localhost:8080`

### Activities
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/activities` | List all activities |
| POST | `/activities` | Create new activity |
| GET | `/activities/{id}` | Get activity details |
| PUT | `/activities/{id}` | Update activity |
| DELETE | `/activities/{id}` | Delete activity |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/register` | Register new user |
| GET | `/users/{id}` | Get user profile |
| PUT | `/users/{id}` | Update user profile |

### Recommendations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/recommendations` | Get AI recommendations |
| GET | `/recommendations/{id}` | Get specific recommendation |

## 🔐 Security

- **OAuth2 PKCE Flow** - Secure authentication from frontend
- **JWT Token Validation** - Gateway validates all requests
- **Resource Server** - Protected API endpoints

## 🔄 Data Flow

1. User logs in via OAuth2 → Token stored in Redux
2. User creates activity → Sent to Gateway
3. Gateway validates token → Routes to Activity Service
4. Activity Service stores in MongoDB → Publishes event to Kafka
5. AI Service consumes event → Generates recommendations
6. Recommendations stored in MongoDB → Available via API

## 🏃 Running All Services

### Using Scripts (Recommended)

Create a `start-all.bat` (Windows) or `start-all.sh` (Linux/Mac) to start all services.

### Manual Start Order

1. Start infrastructure: MySQL, MongoDB, Kafka
2. Start Eureka Server
3. Start Config Server
4. Start business services: User, Activity, AI
5. Start Gateway
6. Start Frontend

## 🧪 Testing

### Backend Tests
```bash
cd backend/<service-name>
mvn test
```

### Frontend Tests
```bash
cd fitness-frontend
npm run lint
```

## 📊 Monitoring

- **Eureka Dashboard**: http://localhost:8761
- **Service Health**: Each service exposes `/actuator/health`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Services not in Eureka | Check if Eureka is running on 8761 |
| Gateway 503 errors | Ensure target services are registered |
| Auth failures | Verify OAuth2 configuration |
| Kafka connection issues | Check Kafka broker is running |

## 📁 Configuration

Each service reads configuration from Config Server. Key configuration files:
- `application.yml` - Service-specific settings
- Database connection strings
- Kafka broker settings
- OAuth2 configuration

## 🚢 Deployment

### Docker (Recommended)
```bash
# Build all services
cd backend/<service-name>
mvn clean package

# Build Docker images
docker build -t fitness/<service-name> .
```

### Production Considerations
- Use container orchestration (Kubernetes)
- Configure external databases
- Set up proper OAuth2 provider
- Enable HTTPS
- Configure monitoring (Prometheus + Grafana)

