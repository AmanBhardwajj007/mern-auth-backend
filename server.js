// import express from "express";
// import cors from "cors";
// import 'dotenv/config';
// import cookieParser from "cookie-parser";
// import connectDB from "./config/mongodb.js";
// import authRouter from './routes/authRoutes.js'
// import userRouter from "./routes/userRoutes.js";


// const app = express();
// const port = process.env.PORT || 4000;
// connectDB();

// const allowedOrigins = ['http://localhost:5173']

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser())
// app.use(cors({origin: allowedOrigins, credentials: true}))

// // API Endpoints
// app.get('/', (req, res) => {
//     res.send('API is running ');
// })
// app.use('/api/auth', authRouter)
// app.use('/api/user', userRouter)

// app.listen(port, () => console.log(`Server started on port ${port}`));


import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";

import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
const allowedOrigins = ["http://localhost:5173"];

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

// Ensure DB is connected before handling requests
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("API is running");
});
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

export default app;
