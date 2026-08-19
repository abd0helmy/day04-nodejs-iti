import express from 'express';
import healthRoutes from './routes/health.routes.js';
import userRoutes from './routes/user.routes.js';
import taskRoutes from './routes/task.routes.js';
import ErrorHandler from './middlewares/errorHandler.middleware.js';
import notFound from './middlewares/notFound.middleware.js';

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Use the health routes
app.use('/api/v1/health', healthRoutes);

// Use the user routes
app.use('/api/v1/users', userRoutes);

// Use the task routes
app.use('/api/v1/tasks', taskRoutes);

// Handle 404 errors for undefined routes
app.use(notFound);

// Custom error handling middleware
app.use(ErrorHandler);

export default app;
