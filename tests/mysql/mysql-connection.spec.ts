import { expect, test } from "@playwright/test";
import type { RowDataPacket } from "mysql2";
import mysql from "mysql2/promise";
import { environment } from "../../config/environment";

interface CustomerRow extends RowDataPacket {
  customer_id: number;
  email: string;
}

test("connects to MySQL and reads a seeded customer", async () => {
  const { mysqlHost, mysqlPort, mysqlUser, mysqlPassword, mysqlDatabase } = environment;

  if (mysqlUser === undefined || mysqlUser.length === 0 || mysqlPassword === undefined) {
    throw new Error("Set MYSQL_USER and MYSQL_PASSWORD in .env before running the MySQL smoke test.");
  }

  if (!Number.isInteger(mysqlPort) || mysqlPort < 1 || mysqlPort > 65535) {
    throw new Error("MYSQL_PORT must be an integer between 1 and 65535.");
  }

  const connection = await mysql.createConnection({
    host: mysqlHost,
    port: mysqlPort,
    user: mysqlUser,
    password: mysqlPassword,
    database: mysqlDatabase,
    connectTimeout: 10_000
  });

  try {
    const [customers] = await connection.query<CustomerRow[]>(
      "SELECT customer_id, email FROM customers WHERE customer_id = 1"
    );

    expect(customers).toHaveLength(1);
    expect(customers[0]).toMatchObject({
      customer_id: 1,
      email: "jack@gmail.com"
    });
  } finally {
    await connection.end();
  }
});
