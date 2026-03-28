import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { getValues } from './services/cardComposer';

const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Middleware for CORS handling
app.use(cors());

// Endpoint to retrieve values
app.get('/values', (req: Request, res: Response, next: NextFunction) => {
  try {
    const values = getValues();
    res.json(values);
  } catch (error) {
    // Passes the error to the error-handling middleware below
    next(error);
  }
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('❌ Server Error:', err.stack);

  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

export default app;
