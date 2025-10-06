const express = require('express');
const app = express();
const userrouter = require('./routers/userrouter');
const itineraryRouter = require('./routers/itineraryrouter');
const cors = require('cors');

const port = 5000;
// get - to read data
// post - to save data
// put - to update data
// delete - to delete data
// rest API - where the backend is same but frontend can me more than one and different.
//

//middleware
app.use(cors({
    origin:['http://localhost:3000']
}));
app.use (express.json());
app.use('/user',userrouter);
app.use('/itinerary',itineraryRouter);

// endpoint
app.get('/', (req, res) => {
    res.send('response from express')
});


//starting the server
app.listen(port, () => {
    console.log('server started');
});