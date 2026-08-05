const express = require('express');
const app = express();
const port = 8080;

app.get('/', (req, res) => {
  res.send('Welcoe to the Conatinerized Cafe! Our Docker Containers are running perfectly.');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});



