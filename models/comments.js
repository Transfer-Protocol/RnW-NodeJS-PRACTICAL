const mongoose = require('mongoose');

const commentsSchema = new mongoose.Schema({
    comment: {
        type: String,
        required: true
    },
    commenter: {
        type: mongoose.Schema.ObjectId,
        ref: 'user',
        required: true
    },

    recipeRef : {
        type: mongoose.Schema.ObjectId,
        ref: 'recipe',
        required: true
    }
})

const userModel = mongoose.model('comment', commentsSchema);
module.exports = userModel;