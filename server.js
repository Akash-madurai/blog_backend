require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser')
const postRoutes = require('./routes/posts')
const cors = require('cors');
const categoryRoutes = require('./routes/categories')


const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

//middleware
app.use(bodyParser.json());
app.use(cors());

// connecting DataBase
mongoose.connect(MONGO_URI)
.then(() => {
    console.log("DB Connected")
}).catch((err) => {
    console.log(`DB error:${err}`)
})

//use Routes
app.use('/api/posts',postRoutes);
app.use('/api/categories',categoryRoutes);

app.listen(PORT,() => {
    console.log(`Server running on Port:${PORT}`)
})