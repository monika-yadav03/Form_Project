import express from "express";
import router from "./routes/router.js";
import cors from "cors";

const app = express();
app.use(cors());
// console.log(data);w
// End Point
app.use(express.json());
app.use("/ems", router);

// configration file

const PORT = 3031;
app.listen(PORT, () => console.log(`Server is running at ${PORT}`));

export default app;
