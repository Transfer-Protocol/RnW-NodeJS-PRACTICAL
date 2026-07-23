const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/practical')
.then(() => {
    console.log('mongoose successfully connected');
})
.catch((err) => {
    console.log('MongoDB may not be activated: ', err);
})