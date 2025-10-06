const { Schema, model } = require('../connection');

const mySchema = new Schema({
    title: String,
    startDate: String,
    endDate: String,
    destinations: [
        {
            day: Number,
            location: String,
            activities: String,
            note: String
        }
    ]
});

module.exports = model('itinerary', mySchema);