const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'your_password',
  database: 'restaurant_db',
});

const back = '<br><br><a href="/">Back to Home</a>';

function fail(res, err) {
  console.error(err);
  res.status(500).send('Sorry, your data could not be saved. Please try again.' + back);
}

app.post('/order', async (req, res) => {
  const { name, phone, food, quantity, address } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO orders (customer_name, phone, food, quantity, total, address)
       SELECT $1, $2, name, $4::int, price * $4::int, $5
       FROM food_items WHERE name = $3
       RETURNING total`,
      [name, phone, food, quantity, address]
    );
    if (result.rowCount === 0) return res.status(400).send('This item is not in the menu.' + back);
    res.send('Order recieved! Total bill: Rs. ' + result.rows[0].total + back);
  } catch (err) {
    fail(res, err);
  }
});

app.post('/reservation', async (req, res) => {
  const { name, phone, date, time, guests, request } = req.body;
  try {
    await pool.query(
      `INSERT INTO reservations
       (customer_name, phone, reservation_date, reservation_time, guests, special_request)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [name, phone, date, time, guests, request]
    );
    res.send('Your table has been booked!' + back);
  } catch (err) {
    fail(res, err);
  }
});

app.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  try {
    await pool.query(
      'INSERT INTO messages (name, email, subject, message) VALUES ($1, $2, $3, $4)',
      [name, email, subject, message]
    );
    res.send('Your message has been recieved!' + back);
  } catch (err) {
    fail(res, err);
  }
});

app.listen(3000, () => console.log('Server is running: http://localhost:3000'));
