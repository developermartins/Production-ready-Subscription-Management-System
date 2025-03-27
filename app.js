import express from 'express';
import { PORT } from './config/env.js';

const app = express();

app.get('/', (_req, res) => {
  res.send("Welcome to Subs Tracker API! 🔥");
});

app.listen(PORT, () => {
    console.log(`Subs Tracker API is running on http://localhost:${PORT}`);
});

export default app;
