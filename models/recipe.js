const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    ingredients: [
        
    ],
    author: {
        type: mongoose.Schema.ObjectId,
        ref: 'user',
        required: true
    }
})

const userModel = mongoose.model('recipe', recipeSchema);
module.exports = userModel;