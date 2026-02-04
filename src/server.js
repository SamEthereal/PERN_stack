import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";

const app = express();
const PORT = process.env.PORT || 5000;
// file path from the RTL of the current module
const __filename = fileURLToPath(import.meta.url);
// get the dierctory name from the file path
const __dirname = path.dirname(__filename);
app.use(express.json());
app.use(express.static(path.join(__dirname,'../public')))

app.get('/', (req,res)=> {
    res.sendFile(path.join(__dirname, '../public', 'index.html'));
   
})

app.use('/auth', authRoutes);
app.use('/todos', authMiddleware, todoRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});