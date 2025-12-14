const request = require("supertest");
const app = require("../server");

describe("Auth Test", () => {
  it("should register user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test",
      email: "test@test.com",
      password: "123456"
    });
    expect(res.statusCode).toBe(200);
  });
});
