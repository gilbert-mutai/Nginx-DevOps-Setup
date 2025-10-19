const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

const replicaApp = process.env.APP_NAME

// Serve all static files (HTML, CSS, images) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Route for the homepage
app.get('/', (req, res) => {
  res.setHeader('X-Served-By', replicaApp);
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
  console.log(`Request served by ${replicaApp}`);
});


// Start the server
app.listen(port, () => {
  console.log(`${replicaApp} is listening on port ${port}`);
});
