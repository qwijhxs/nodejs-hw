import express from "express";
import cors from "cors";
import "dotenv/config";
import { errors } from "celebrate";

import { connectMongoDB } from './db/connectMongoDB.js';
import { errorHandler } from "./middleware/errorHandler.js";
import { logger } from "./middleware/logger.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import router from "./routes/notesRoutes.js";

const app = express();
const PORT = process.env.PORT ?? 3030;

app.use(logger);
app.use(cors());
app.use(express.json());
app.use(router);
app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});