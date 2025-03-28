import express from 'express';
import { PORT } from './config/env.js';

import subscriptionRouter from './routes/subscription.routes.js';
import connectToDatabase from './database/mongodb.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';

const app = express();

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/user', userRouter);
app.use('/api/v1/subscription', subscriptionRouter);

app.listen(PORT, async () => {
    console.log(`Subs Tracker API is running on http://localhost:${PORT}`);

    await connectToDatabase();
});

export default app;
