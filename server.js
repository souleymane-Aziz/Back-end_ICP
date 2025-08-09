const express = require('express');
const bodyParser = require('body-parser');
const employeRoutes = require('./routes/employe.routes')
require('dotenv').config({path: './config/.env'});
require('./config/db')
const app = express();
const cors = require('cors');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended : true}));

app.use(cors({
  origin: 'http://localhost:3000' // frontend React
}));
//routes
app.use('/api/employe', employeRoutes);




//server
app.listen(process.env.PORT, ()=>{
    console.log(`Listening on port ${process.env.PORT}`)
})