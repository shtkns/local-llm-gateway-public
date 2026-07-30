import express from "express";
import cors from "cors";

import chatRouter from "./routes/chatRouter";
import accountRouter from "./routes/accountsRouter";
import talksRouter from "./routes/talksRouter";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/talks", talksRouter);

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
