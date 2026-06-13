import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../src/app.js";

describe("GET /api/health", () => {
    it("returns 200", async () => {
        const response = await request(app).get("/api/health");

        expect(response.status).toBe(200);
         expect(response.body).toEqual({ status: "0K" });
    });
});