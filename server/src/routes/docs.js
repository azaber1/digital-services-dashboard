import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec } from '../swagger/openApiSpec.js';

export const docsRouter = express.Router();

docsRouter.use('/', swaggerUi.serve, swaggerUi.setup(openApiSpec));

