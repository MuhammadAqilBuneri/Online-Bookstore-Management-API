 const express = require('express');
 const mongoose = require('mongoose');
 require('dotenv').config();

 const app = express();

 // Middleware: JSON data ko samajhne ke liye
 app.use(express.json());

 // Simple Route
 app.get('/', (req, res) => {
     res.send('Bookstore API kamyabi se chal rahi hai!');
 });

 // Database Connection aur Server ko Start karna
 const PORT = process.env.PORT || 5000;

 mongoose.connect(process.env.MONGO_URI)
     .then(() => {
         console.log('MongoDB kamyabi se connect ho gaya hai!');
         app.listen(PORT, () => {
             console.log(`Server port ${PORT} par live ho chuka hai...`);
         });
     })
     .catch(err => {
         console.error('Database connection mein masla aya:', err);
     });