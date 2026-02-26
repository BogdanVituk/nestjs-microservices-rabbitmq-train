Order Service
Ядро бізнес-логіки. Керує створенням та станами замовлень.

Технології: PostgreSQL, Prisma.

Комунікація:

Inbound: gRPC/REST від Gateway.

Outbound: RabbitMQ Producer (подія order.created).

Логіка: При створенні замовлення сервіс резервує товар у БД та надсилає повідомлення в RabbitMQ для ініціації оплати.