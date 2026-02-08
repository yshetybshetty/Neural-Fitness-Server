import express from 'express';
import dotenv from 'dotenv';
import httpModule from 'http';
import connectDB from './DBconnection.js';

dotenv.config();
const app = express();
const http = httpModule.createServer(app);
const PORT = process.env.PORT || 3000;

// Connect to Database
connectDB();

app.get('/', (_, res) => {
    res.send('Hello World!');
});

http.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

