require('dotenv').config();

const apiKey = process.env.API_KEY;

const authenticate = (req, res, next) => {
  const requestApiKey = req.headers['x-api-key']; // API key is passed in the request headers

  console.log('here', requestApiKey);
  if (!requestApiKey) {
    return res.status(401).json({ error: 'API key is required' });
  }

  if (requestApiKey !== apiKey) {
    return res.status(403).json({ error: 'Forbidden: Invalid API key' });
  }

  next(); // API key is valid, continue with the request
};

module.exports = authenticate;
