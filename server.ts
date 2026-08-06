import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import apiRouter from './server/api.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API routes
app.use('/api', apiRouter);

// Serve static assets in production
const distPath = path.resolve(process.cwd(), 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Decor Server] Running on http://0.0.0.0:${PORT}`);
});
