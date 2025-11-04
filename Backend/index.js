require('dotenv').config();
const connectToMongo = require('./db');
const express = require('express');
const cors = require('cors');

connectToMongo();
const app = express();
const port = process.env.PORT || 5000;

// middleware to parse JSON bodies
app.use(express.json());
// enable CORS so frontend (localhost:3000) can call the API
app.use(cors());

// Mount routers
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});