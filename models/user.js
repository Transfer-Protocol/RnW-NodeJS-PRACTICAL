const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    },

    recipe: {
        type: mongoose.Schema.ObjectId,
        ref: 'recipe'
    }
})

const userModel = mongoose.model('user', userSchema);
module.exports = userModel;