const request = require("supertest");
const app = require("../src/app");

describe("Node.js API Tests", () => {

    test("GET / should return welcome message", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Hello from Node.js CI/CD!");

    });

    test("GET /health should return UP", async () => {

        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);

        expect(response.body.status).toBe("UP");

    });

});
