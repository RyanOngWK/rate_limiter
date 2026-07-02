const express = require('express');
const router = express.Router();

// 1. This actually handles: GET /api
// (Because the '/api' was already handled by server.js)
router.get('/', (req, res) => {
  res.send('Welcome to the API base URL');
});

module.exports = router;

router.get('/data', (req, res) => {
  res.json({ message: 'Here is some data from the API' });
});

router.get('/ip', (req, res) => {
  const forwarded = req.headers['x-forwarded-for'];
  
  const ip = typeof forwarded === 'string' 
    ? forwarded.split(',')[0].trim() 
    : req.socket.remoteAddress;

  res.json({ ip: ip });
});

// 1. Notice we use router.post instead of router.get
router.post('/users', (req, res) => {
  
  // 2. Read the translated data from req.body
  const incomingData = req.body;
  
  // 3. Log it to your terminal so you can see it
  console.log('--> New user data received:', incomingData);
  
  // You can even extract specific pieces of it:
  // const newUserName = req.body.name;

  // 4. Always send a response back, otherwise the user's browser will hang forever!
  res.send({ 
    message: "User successfully created!", 
    dataYouSent: incomingData 
  });
  
});

module.exports = router;