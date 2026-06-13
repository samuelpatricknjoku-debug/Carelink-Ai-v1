import express from "express";

const app = express();

app.use(express.json());

app.get("/api/health",(req, res) => {
    res.json({ status: "0K" });
});

export default app;