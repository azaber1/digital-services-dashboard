import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { authRouter } from './routes/auth.js';
import { casesRouter } from './routes/cases.js';
import { analyticsRouter } from './routes/analytics.js';
import { docsRouter } from './routes/docs.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Simple structured logging (Splunk/Dynatrace-friendly)
app.use(
  morgan('combined', {
    stream: {
      write: (message) => {
        console.log(
          JSON.stringify({
            level: 'info',
            message: message.trim(),
            service: 'ssa-digital-services-api',
            timestamp: new Date().toISOString()
          })
        );
      }
    }
  })
);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'ssa-digital-services-api' });
});

app.use('/api/auth', authRouter);
app.use('/api/cases', casesRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/docs', docsRouter);

app.use(errorHandler);

export default app;

