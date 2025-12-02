import express, { Request, Response } from "express";
import bookRoutes from "./routes/books"; // ensure path correct
import { requestLogger } from "./middleware/logger";

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

// Middleware
app.use(express.json());         // <- must have (body parser)
app.use(requestLogger);         // logger middleware

// Routes
app.use("/api/books", bookRoutes);

// root
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Irfan Online Book Store API");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
