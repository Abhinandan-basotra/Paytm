import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db';
import userRoutes from './routes/user.routes'
import cookieParser from 'cookie-parser';
import amountRoutes from './routes/ammount.routes'
import cors from 'cors'
import bodyParser from 'body-parser';

declare global {
  namespace Express {
    interface Request {
      id?: string;
    }
  }
}



dotenv.config({})
const app = express();

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

const corOptions = {
  origin: 'http://localhost:5173',
  credentials: true
}
app.use(cors(corOptions))

const port = process.env.PORT || 3000;

//routes
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/amount', amountRoutes);



app.listen(port, () => {
    console.log(`Sever is connnected on PORT ${port}`);
    connectDb();
})