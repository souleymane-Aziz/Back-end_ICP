const mongoose = require('mongoose');

mongoose
  .mongoose.connect("mongodb+srv://" + process.env.DB_USER_PASS + "@projecticp.u0up25a.mongodb.net/projet-icp"
  )
  .then(()=>console.log('Connected on mongodb'))
  .catch((err)=>console.log('Failed to connect to mongodb ',  err))