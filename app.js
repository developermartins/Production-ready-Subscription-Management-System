import express from 'express';
import { PORT } from './config/env.js';

import arcjetMiddleware from './middlewares/arcjet.middleware.js';
import subscriptionsRouter from './routes/subscription.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';
import workflowRouter from './routes/workflow.routes.js';
import connectToDatabase from './database/mongodb.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetMiddleware);

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/workflows', workflowRouter)
app.use('/api/v1/subscriptions', subscriptionsRouter);

app.use(errorMiddleware);

app.listen(PORT, async () => {
    console.log(`Subs Tracker API is running on http://localhost:${PORT}`);

    await connectToDatabase();
});

export default app;
