CREATE DATABASE IF NOT EXISTS demo_shop
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE demo_shop;

CREATE TABLE IF NOT EXISTS customers (
  customer_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (customer_id),
  UNIQUE KEY uq_customers_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
  product_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT UNSIGNED NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (product_id),
  CONSTRAINT chk_products_price CHECK (price >= 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `orders` (
  order_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_id INT UNSIGNED NOT NULL,
  order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('pending', 'paid', 'shipped', 'cancelled')
    NOT NULL DEFAULT 'pending',
  total DECIMAL(10,2) NOT NULL DEFAULT 0,
  PRIMARY KEY (order_id),
  KEY ix_orders_customer_id (customer_id),
  CONSTRAINT fk_orders_customer
    FOREIGN KEY (customer_id) REFERENCES customers (customer_id)
    ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_items (
  order_item_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (order_item_id),
  UNIQUE KEY uq_order_items_order_product (order_id, product_id),
  KEY ix_order_items_product_id (product_id),
  CONSTRAINT fk_order_items_order
    FOREIGN KEY (order_id) REFERENCES `orders` (order_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_order_items_product
    FOREIGN KEY (product_id) REFERENCES products (product_id)
    ON UPDATE CASCADE,
  CONSTRAINT chk_order_items_quantity CHECK (quantity > 0),
  CONSTRAINT chk_order_items_unit_price CHECK (unit_price >= 0)
) ENGINE=InnoDB;

INSERT INTO customers (customer_id, name, email, phone, created_at)
VALUES
  (1, 'Jack', 'jack@gmail.com', '987654321', '2026-12-23 00:00:00'),
  (2, 'Alice', 'alice@gmail.com', '987654322', '2026-12-23 00:00:00')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  email = VALUES(email),
  phone = VALUES(phone),
  created_at = VALUES(created_at);

INSERT INTO products (product_id, name, description, price, stock, is_active)
VALUES
  (1, 'Wireless Mouse', 'Ergonomic wireless mouse', 19.99, 50, TRUE),
  (2, 'Notebook', 'A5 ruled notebook', 9.99, 100, TRUE),
  (3, 'Laptop Stand', 'Adjustable aluminum laptop stand', 29.99, 25, TRUE)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  description = VALUES(description),
  price = VALUES(price),
  stock = VALUES(stock),
  is_active = VALUES(is_active);

INSERT INTO `orders` (order_id, customer_id, order_date, status, total)
VALUES
  (1, 1, '2026-12-23 10:00:00', 'paid', 49.97),
  (2, 2, '2026-12-23 11:30:00', 'pending', 29.99)
ON DUPLICATE KEY UPDATE
  customer_id = VALUES(customer_id),
  order_date = VALUES(order_date),
  status = VALUES(status),
  total = VALUES(total);

INSERT INTO order_items (order_item_id, order_id, product_id, quantity, unit_price)
VALUES
  (1, 1, 1, 2, 19.99),
  (2, 1, 2, 1, 9.99),
  (3, 2, 3, 1, 29.99)
ON DUPLICATE KEY UPDATE
  order_id = VALUES(order_id),
  product_id = VALUES(product_id),
  quantity = VALUES(quantity),
  unit_price = VALUES(unit_price);

SHOW TABLES;
