import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoute.js';
import dossierRoutes from './routes/dossierRoute.js';

const app = express();


// Browser origins allowed through CORS. Defaults to the deployed Vercel
// frontend; set CORS_ORIGINS (comma separated) to add local development, e.g.
// CORS_ORIGINS=http://localhost:5173,https://laww-flame.vercel.app
const allowedOrigins = (process.env.CORS_ORIGINS || "https://laww-flame.vercel.app")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/dossiers", dossierRoutes);
app.get('/', (req, res) => {
  res.send('Hello, World');
});

export default app;