const functions = require('@google-cloud/functions-framework');

functions.http('helloWorld', (req, res) => {
  res.status(200).send({
    message: 'Hello from Cloud Run Functions!',
    timestamp: new Date().toISOString(),
    env: process.env.WORKSPACE_ENV || 'unknown'
  });
});
