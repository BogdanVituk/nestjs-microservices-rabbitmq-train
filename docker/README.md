Infrastructure Services

This project uses containerized infrastructure services for database and message broker.

 Services Overview

The following services are defined in docker-compose.yml:

 PostgreSQL 15 – main relational database
 RabbitMQ (Management) – message broker for async communication

Environment Variables

Create a .env file in the project root:

POSTGRES_USER=your_user
POSTGRES_PASSWORD=your_password
RABBITMQ_DEFAULT_USER=admin
RABBITMQ_DEFAULT_PASS=admin