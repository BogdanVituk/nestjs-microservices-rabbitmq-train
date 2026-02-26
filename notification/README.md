Notification Service
Сервіс для зв'язку з клієнтом.

Комунікація: RabbitMQ Consumer.

Функції:

Слухає топік payment.success.

Імітує надсилання Email/Push-сповіщення користувачу про успішне замовлення.

Логування всіх критичних подій системи для аналітики.


## 🚀 Налаштування та запуск

### 1. Змінні оточення (.env)
Створіть файл `.env` у папці сервісу:
```env Н
RMQ_URL="amqp://guest:guest@localhost:5672"
RMQ_QUEUE="notifications_queue"



