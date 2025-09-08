import express from "express";
import aiRoutes from "./src/routes/ai.routes";
import chatRoutes from "./src/routes/chat.routes";
import infoRoutes from "./src/routes/information.routes";
import requesInfoRoutes from "./src/routes/requestInfo.routes";

const app = express();

app.use(express.json());

app.use("/ai", aiRoutes)
app.use("/chat", chatRoutes)
app.use("/info", infoRoutes)
app.use("/requestInfo", requesInfoRoutes)

export default app