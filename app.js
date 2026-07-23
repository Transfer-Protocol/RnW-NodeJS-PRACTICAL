const express = require('express');
const cookieParser = require('cookie-parser');
const env = require('dotenv');
const path = require('path');
const jwt = require('jsonwebtoken');
require('./config/db');

env.parse('.env');
env.config();

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use(express.urlencoded());
app.use(cookieParser());

// console.log(jwt.sign({'name': 'Siddharth Chattopadhyay'}, process.env.JSON_SECRET))
// console.log(jwt.verify('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiU2lkZGhhcnRoIENoYXR0b3BhZGh5YXkiLCJpYXQiOjE3ODQ3ODk3MzJ9.CNYWHGwIts5nQ2H7x0GSJqZEu0rpRLlJ9xU4CqQlYSg', process.env.JSON_SECRET))

app.use('/', require('./routes/views'));
app.use('/', require('./routes/user'));
app.use('/', require('./routes/recipe'));

app.use("", (req, res, next) => {
    next();
})

app.listen(80, (err) => {
    if (err) 
        return console.log('error: ', err);
    console.log('Server is listening on 127.0.0.1');
});