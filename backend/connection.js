const mongoose = require ('mongoose');

const url = 'mongodb+srv://samriddhi:maomao55@cluster0.xa4qkvo.mongodb.net/mydb1100?retryWrites=true&w=majority&appName=Cluster0';

//asynchronous fuction - promise object
mongoose.connect(url)
.then((result) => {
    console.log('database connected');
   // console.log(result);
    
}).catch((err) => {
    console.log(err);
});

module.exports = mongoose;