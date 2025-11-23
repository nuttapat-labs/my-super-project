const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

app.get('/health', (req, res) => res.json({status: 'ok'}));

app.post('/chat', (req, res) => {
  const msg = req.body.msg || '';
  res.json({response: `AI received: ${msg}`});
});

app.listen(3000, () => console.log('🚀 Server running on port 3000'));
