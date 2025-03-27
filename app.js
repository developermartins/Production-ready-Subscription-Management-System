import express from 'express';

const app = express();
const port = 3000;

app.get('/', (_req, res) => {
  res.send("Welcome to Subs Tracker API! 🔥");
});

app.listen(port, () => {
    console.log(`Subs Tracker API is running on http://localhost:${port}`);
});



export default app;
