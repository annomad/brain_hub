import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config';
import routes from './routes';
import { errorHandler, requestLogger } from './middleware/auth';

const app = express();

// Middleware
app.use(requestLogger);
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: config.security.maxUploadSize }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1', routes);

// Error handling
app.use(errorHandler);

export default app;