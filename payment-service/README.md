Payment Service
Сервіс обробки фінансових операцій.

Технології: RabbitMQ.

Комунікація:

Inbound: RabbitMQ Consumer (топік order.created).

Outbound: RabbitMQ Producer (топік payment.success або payment.failed).

Особливість: Працює повністю асинхронно. Якщо оплата успішна, надсилає сигнал, який зчитують order-service (для зміни статусу) та notification.

## 🚀 Налаштування та запуск

### 1. Змінні оточення (.env)
Створіть файл `.env` у папці сервісу:
```env
GRPC_PORT=50056
GRPC_HOST='localhost'
DATABASE_URL="postgresql://name:password@localhost:5433/krutish_record_payment"


