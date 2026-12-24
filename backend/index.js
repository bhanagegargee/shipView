const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({origin : 'http://localhost:5173'}));

app.get('/api/status', (req, res) => {
  res.json({ message: 'Connected to Node backend!' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
