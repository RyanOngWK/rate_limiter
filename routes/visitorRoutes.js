const express = require('express');

// 1. Create a "mini-app" just for handling routes
const router = express.Router(); 

let visitCount = 0;

// 2. Define the route exactly like you did before, but use 'router' instead of 'app'
router.get('/', (req, res) => {
  visitCount++;
  console.log(`--> A customer walked in! (Total visits: ${visitCount})`);
  res.send(`Hello! You are visitor number ${visitCount}`);
});
router.get('/about', (req, res) => {
  res.send('This is the about page. We are a small business that loves visitors!');
});
// 3. Export this router so other files can use it
module.exports = router;

