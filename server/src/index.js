import dotenv from 'dotenv';
import app from './server.js';

dotenv.config();

const port = process.env.PORT || 4000;

app.listen(port, () => {
  // Simple log format that could be shipped to Splunk/Dynatrace in a real system
  console.log(
    JSON.stringify({
      level: 'info',
      message: `Server listening on port ${port}`,
      service: 'ssa-digital-services-api',
      timestamp: new Date().toISOString()
    })
  );
});

