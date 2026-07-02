//const { createServer } = require('node:http'); //constant is a way to declare a variable whose reference cannot be reassigned after it is initially set.
//constant prevents reassignment
//const prevents reassignment, but it doesn't make objects or arrays completely immutable. If you have const user = { name: "John" }, you can still change the name via user.name = "Jane", you just can't set user to a brand new object.

const express = require('express')
const app = express() //creating an instance of express
const PORT = 3000

app.use(express.json());

const visitorRouter = require('./routes/visitorRoutes') //importing the router from visitorRoutes.js
const apiRouter = require('./routes/apiRoutes') //importing the router from apiRoutes.js
const rateLimiter = require('./middleware/slidingRateLimiter') //importing the rate limiter middleware

app.use(rateLimiter); // Apply the rate limiter middleware to all routes
app.use('/', visitorRouter) //telling the app to use the visitor router for the root path
app.use('/api', apiRouter) //telling the app to use the API router for the /api path

app.listen(PORT, () => {
  console.log(`--> Server is open for business at http://127.0.0.1:${PORT}/`);
});