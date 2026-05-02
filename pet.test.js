const request = require("supertest");

const BASE_URL = "https://petstore.swagger.io/v2";

describe("Swagger Petstore API tests", () => {

  const PET_ID = Date.now();
  const UPDATED_NAME = "UpdatedDoggo";

  test("POST /pet - create new pet", async () => {
    const response = await request(BASE_URL)
      .post("/pet")
      .send({
        id: PET_ID,
        name: "Doggo",
        status: "available",
        photoUrls: ["https://example.com/dog.jpg"]
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(PET_ID);
    expect(response.body.name).toBe("Doggo");
  });

  test("GET /pet/{id} - get created pet", async () => {
    const response = await request(BASE_URL)
      .get(`/pet/${PET_ID}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(PET_ID);
  });

  test("PUT /pet - update pet", async () => {
    const response = await request(BASE_URL)
      .put("/pet")
      .send({
        id: PET_ID,
        name: UPDATED_NAME,
        status: "sold",
        photoUrls: ["https://example.com/dog.jpg"]
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(UPDATED_NAME);
    expect(response.body.status).toBe("sold");
  });

  test("DELETE /pet/{id} - delete pet", async () => {
    const response = await request(BASE_URL)
      .delete(`/pet/${PET_ID}`);

    expect(response.statusCode).toBe(200);
  });

  test("GET /pet/{id} - invalid ID", async () => {
    const response = await request(BASE_URL)
      .get("/pet/invalid-id");

    expect(response.statusCode).toBe(404);
  });

  test("POST /pet - missing required field", async () => {
    const response = await request(BASE_URL)
      .post("/pet")
      .send({
        status: "available"
      });

    expect([200, 400]).toContain(response.statusCode);
  });

  test("POST /pet - very long name", async () => {
    const longName = "a".repeat(1000);

    const response = await request(BASE_URL)
      .post("/pet")
      .send({
        id: 999999,
        name: longName,
        status: "available",
        photoUrls: ["https://example.com/dog.jpg"]
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.name.length).toBe(1000);
  });

  test("GET /pet/findByStatus - query parameter", async () => {
    const response = await request(BASE_URL)
      .get("/pet/findByStatus")
      .query({ status: "available" });

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

});