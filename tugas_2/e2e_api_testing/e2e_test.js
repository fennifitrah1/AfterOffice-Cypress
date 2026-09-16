require("dotenv").config();

const request = require("supertest");
const expect = require("chai").expect;
const expectedData = require("./dataTest.json");

const base_url = process.env.base_url;

const endpoint_auth = "/auth";
const endpoint_booking = "/booking";

const valid_username = process.env.valid_username;
const valid_password = process.env.valid_password;

describe("E2E Testing Restful Booker Flow", () => {
  let token;
  let newBookingId;

  //1. Login
  it("Login with valid credential", async function () {
    this.timeout(600000);

    let header = {
      "Content-Type": "application/json",
    };

    let requestBody = {
      "username": valid_username,
      "password": valid_password,
    };

    let response = await request(base_url)
      .post(`${endpoint_auth}`)
      .set(header)
      .send(requestBody);
    expect(response.statusCode).to.equal(200);
    expect(response.body).to.have.property("token");
    expect(response.body.token).to.not.be.empty;

    token = response.body.token;
  });

  //2. Create Booking
  it("Create Booking with valid data", async function () {
    this.timeout(600000);

    let header = {
      "Content-Type": "application/json",
      "Accept": "application/json",
    };

    let requestBody = expectedData;

    let responseCreateBooking = await request(base_url)
      .post(`${endpoint_booking}`)
      .set(header)
      .send(requestBody);
    expect(responseCreateBooking.statusCode).to.equal(200);
    expect(responseCreateBooking.body).to.have.property("bookingid");
    expect(responseCreateBooking.body).to.have.property("booking");
    expect(responseCreateBooking.body.booking).to.deep.equal(requestBody);

    newBookingId = responseCreateBooking.body.bookingid;
  });

  //3. Get Bookin Data by ID
  it("Get Booking by bookingId", async function () {
    this.timeout(600000);

    let header = {
      "Accept": "application/json",
    };

    let responseGetBooking = await request(base_url)
      .get(`${endpoint_booking}/${newBookingId}`)
      .set(header);
    expect(responseGetBooking.statusCode).to.equal(200);
    expect(responseGetBooking.body).to.deep.equal(expectedData);
  });

  //4. Delete Booking
  it("Delete Booking by Id", async function () {
    this.timeout(600000);

    let header = {
      "Content-Type": "application/json",
      "Cookie": `token=${token}`,
    };

    let responseDeleteBooking = await request(base_url)
      .delete(`${endpoint_booking}/${newBookingId}`)
      .set(header);

    expect(responseDeleteBooking.statusCode).to.equal(201);
  });

  //5. Check Data Booking After Delete
  it("Verify booking data is not found after deletion", async function () {
    this.timeout(600000);
    let header = {
      "Accept": "application/json",
    };

    let responseGetBookingAfterDelete = await request(base_url)
      .get(`${endpoint_booking}/${newBookingId}`)
      .set(header);
    expect(responseGetBookingAfterDelete.statusCode).to.equal(404);
  });
});
