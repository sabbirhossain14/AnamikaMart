import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import Database from "better-sqlite3";
import path from "path";

dotenv.config();

const db = new Database("orders.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT,
    address TEXT,
    district TEXT,
    thana TEXT,
    paymentMethod TEXT,
    subtotal REAL,
    deliveryCharge REAL,
    total REAL,
    items TEXT,
    status TEXT DEFAULT 'Pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Email Transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // API route for order confirmation
  app.post("/api/order", async (req, res) => {
    const orderData = req.body;
    const adminEmail = process.env.ADMIN_EMAIL || "sabbirsardershafi93@gmail.com";

    try {
      // Save to Database
      const stmt = db.prepare(`
        INSERT INTO orders (name, phone, address, district, thana, paymentMethod, subtotal, deliveryCharge, total, items)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      stmt.run(
        orderData.name,
        orderData.phone,
        orderData.address,
        orderData.district,
        orderData.thana,
        orderData.paymentMethod,
        orderData.subtotal,
        orderData.deliveryCharge,
        orderData.total,
        JSON.stringify(orderData.items)
      );

      console.log("Order saved to database.");

      // Prepare email content
      const mailOptions = {
        from: `"Anamika Mart" <${process.env.SMTP_USER}>`,
        to: adminEmail,
        subject: `New Order Received from ${orderData.name}`,
        html: `
          <h2>New Order Received</h2>
          <p><strong>Customer Name:</strong> ${orderData.name}</p>
          <p><strong>Phone:</strong> ${orderData.phone}</p>
          <p><strong>Address:</strong> ${orderData.address}, ${orderData.thana}, ${orderData.district}</p>
          <p><strong>Payment Method:</strong> ${orderData.paymentMethod}</p>
          <h3>Order Summary</h3>
          <ul>
            <li><strong>Subtotal:</strong> ৳${orderData.subtotal}</li>
            <li><strong>Delivery Charge:</strong> ৳${orderData.deliveryCharge}</li>
            <li><strong>Total:</strong> ৳${orderData.total}</li>
          </ul>
        `,
      };

      // Attempt to send email
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail(mailOptions);
      }
      
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Error processing order:", error);
      res.status(500).json({ success: false, error: "Failed to process order" });
    }
  });

  // Admin API to update order status
  app.put("/api/admin/orders/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      const stmt = db.prepare("UPDATE orders SET status = ? WHERE id = ?");
      stmt.run(status, id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update status" });
    }
  });

  // Admin API to delete order
  app.delete("/api/admin/orders/:id", (req, res) => {
    const { id } = req.params;
    try {
      const stmt = db.prepare("DELETE FROM orders WHERE id = ?");
      stmt.run(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete order" });
    }
  });

  // Admin API to get orders
  app.get("/api/admin/orders", (req, res) => {
    try {
      const orders = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC").all();
      // Parse items JSON string back to object
      const parsedOrders = orders.map((order: any) => ({
        ...order,
        items: JSON.parse(order.items)
      }));
      res.json(parsedOrders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
