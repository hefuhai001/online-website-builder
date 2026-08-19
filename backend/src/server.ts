import dotenv from "dotenv";
import app from "./app.js";
import { initDatabase } from "./database/init.js";

dotenv.config();

const PORT = process.env.PORT || 3001;

// 初始化数据库
initDatabase();

app.listen(PORT, () => {
  console.log(`🚀 Backend server running at http://localhost:${PORT}`);
});
