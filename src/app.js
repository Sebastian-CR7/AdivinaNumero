import express from "express";
import cors from "cors";

import PartidasRouter from "./service/PartidasService.js";

const app = express();
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Hola mundo desde mi proyecto express")
})


app.use("/partidas", PartidasRouter)

export default app;
