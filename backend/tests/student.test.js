// // import mongoose from "mongoose";
// // import request from "supertest";
// // import app from "../app.js";
// // import connectDB from "../config/db.js";
// // import dotenv from "dotenv";
// // import { Console } from "winston/lib/winston/transports/index.js";

// // dotenv.config();

// // // //run before all tests
// // // beforeAll(async () => {
// // //     await connectDB();
// // // },15000);//,15000

// // // //Runs after all tests
// // // afterAll(async () =>{
// // //     await mongoose.disconnect();
// // // })

// // // describe("Student API Testing",()=>{
// // //     //test 1 : public API
// // //     test("GET/api/students should return success",async ()=>{
// // //         const response = await request(app).get("/api/student");

// // //         expect(response.status).toBe(200);
// // //         expect(response.body.message).toBe("student api");
// // //     });

// // //     //test 2: api route should return 4021 Unathuthorized when no token
// // //     test("GET /api/students should return 401",async () =>{
// // //         const response=await request(app)
// // //         .get("/api/students");

// // //         expect(response.status).toBe(401);
// // //     });
// // // });




// // //create an agent to maintail login cookies
// // const agent =request.agent(app);

// // let studentId;

// // //unique email for every test run
// // const testStudent={
// //     name:"test student",
// //     email:`test${Date.now()}@gmail.com`,
// //     department:"COMPUTER SCIENCE",
// //     age:22,
// //     password:"test123456",
// //     imageUrl:"imageUrl",
// //     imagePublicId:"imagePublicId"
// // };

// // beforeAll(async()=>{
// //     await connectDB();

// //     const login=await agent
// //     .post("/api/students/login")
// //     .set("content-type","application/json; charset=utf-8")
// //     .send({
// //         email:process.env.TEST_EMAIL,
// //         password:process.env.TEST_PASSWORD
// //     });

// //     console.log("login status",login.status);
// //     console.log("login response",login.body);

// //     expect(login.status).toBe(200);
// // },30000);

// // //close DB after all tests
// // afterAll(async()=>{
// //     await mongoose.disconnect();
// // },10000);

// // describe("Student CRUD Testing",()=>{

// //     //1. CREATE student
// //     test("POST - Add student",async()=>{
// //         const response=await agent
// //             .post("/api/students")
// //             .send(testStudent);

// //             expect(response.status).toBe(201);
// //             expect(response.body.message).toBe("Student created successfully")

// //             studentId=response.body.student._id;
// //     })
// // })





// import request from "supertest";
// import app from "../app.js";

// import {
//     connectTestDB,
//     clearTestDB,
//     closeTestDB
// } from "./setup.js";

// beforeAll(async()=>{
//     await connectTestDB();
// });
// beforeEach(async()=>{
//     await clearTestDB();
// });
// afterAll(async()=>{
//     await closeTestDB();
// });

// describe("Student API Testing",()=>{

//     test("GET students",async ()=>{

//         const response=await request(app)
//         .get("/api/students");

//         expect(response.statusCode).toBe(200);
//     });

//     //test case 2
//     test("POST student",async()=>{
//         const newStudent={
//             name:"kanika s",
//             email:"kanikas@gmail.com",
//             department:"cse",
//             age:22,
//             password:"kanika",
//             imageUrl:"http://example.com/image.jpg",
//             imagePublicId:"image123"
//         };
//         const response=await request(app)
//         .post("/api/students")
//         .send(newStudent);

//         expect(response.statusCode).toBe(201);
//         expect(response.body.message).toBe("Student created successfully")
//     });

//     //test 3
//     test("PUT student",async()=>{
//         const newStudent={
//             name:"kanika s",
//             email:"kanikas@gmail.com",
//             department:"cse",
//             age:22,
//             password:"kanika",
//             imageUrl:"http://example.com/image.jpg",
//             imagePublicId:"image123"
//         };
//         const response=await request(app)
//         .post("/api/students")
//         .send(newStudent);
//         let studentId=response.body.student._id
//         const updatedStudent={
//             name:"kani",
//             email:"kani@gmail.com",
//             department:"csbs",
//             age:22,
//             password:"kanika",
//             imageUrl:"http://example.com/image.jpg",
//             imagePublicId:"image123"
//         }

//         //update student
//         const respons=await request(app)
//         .put(`/api/students/${studentId}`)
//         .send(updatedStudent);

//         expect(respons.statusCode).toBe(200);
//         //expect(response.body.message).toBe("Student created successfully")
//     });
// });





// import request from "supertest";
// import app from "../app.js";

// import {
//     connectTestDB,
//     clearTestDB,
//     closeTestDB
// } from "./setup.js";

// const agent = request.agent(app);

// let studentId;

// const testStudent = {
//     name: "kanika s",
//     email: `kanikas${Date.now()}@gmail.com`,
//     department: "cse",
//     age: 22,
//     password: "kanika123",
//     imageUrl: "http://example.com/image.jpg",
//     imagePublicId: "image123"
// };

// beforeAll(async () => {
//     await connectTestDB();

//     // Login using an existing test account
//     const login = await agent
//         .post("/api/students/login")
//         .send({
//             email: process.env.TEST_EMAIL,
//             password: process.env.TEST_PASSWORD
//         });

//     console.log("Login status:", login.status);
//     console.log("Login response:", login.body);

//     expect(login.status).toBe(200);

// }, 30000);

// beforeEach(async () => {
//     await clearTestDB();
// });

// afterAll(async () => {
//     await closeTestDB();
// }, 30000);

// describe("Student API Testing", () => {

//     // Test 1: GET students
//     test("GET students", async () => {

//         const response = await agent
//             .get("/api/students");

//         expect(response.statusCode).toBe(200);
//     });

//     // Test 2: POST student
//     test("POST student", async () => {

//         const response = await agent
//             .post("/api/students")
//             .send(testStudent);

//         expect(response.statusCode).toBe(201);

//         expect(response.body.message)
//             .toBe("Student created successfully");

//         studentId = response.body.student._id;
//     });

//     // Test 3: PUT student
//     test("PUT student", async () => {

//         const newStudent = {
//             ...testStudent,
//             email: `update${Date.now()}@gmail.com`
//         };

//         const createResponse = await agent
//             .post("/api/students")
//             .send(newStudent);

//         expect(createResponse.statusCode).toBe(201);

//         studentId = createResponse.body.student._id;

//         const updatedStudent = {
//             name: "kani",
//             email: `kani${Date.now()}@gmail.com`,
//             department: "csbs",
//             age: 22,
//             password: "kanika123",
//             imageUrl: "http://example.com/image.jpg",
//             imagePublicId: "image123"
//         };

//         const updateResponse = await agent
//             .put(`/api/students/${studentId}`)
//             .send(updatedStudent);

//         expect(updateResponse.statusCode).toBe(200);
//     });

// });





// import request from "supertest";
// import app from "../app.js";
// import {
//   connectTestDB,
//   clearTestDB,
//   closeTestDB
// } from "./setup.js";

// beforeAll(async () => {await connectTestDB();});
// beforeEach(async () => {await clearTestDB();});
// afterAll(async () => {await closeTestDB();});

// describe("Student API Testing", () => {
// //test case 1
//   test("GET students", async () => {

//     const response = await request(app)
//       .get("/api/students");

//     expect(response.statusCode).toBe(200);
// });
// //test case 2
// test("POST student", async () => {
//     const newStudent = {
//       name: "pratho",
//       email: "pratho@gmail.com",
//       department: "CSE",
//       age: 22,
//       password: "password123",
//       imageUrl: "http://example.com/image.jpg",
//       imagePublicId: "image123"
//     };
//     const response = await request(app)
//     .post("/api/students")
//     .send(newStudent);

//     expect(response.statusCode).toBe(201);
//     expect(response.body.message).toBe("Student created successfully");
//   })

//   //test case 3
  
// test("put student", async () => {
//     const newStudent = {
//       name: "pratho",
//       email: "pratho@gmail.com",
//       department: "CSE",
//       age: 22,
//       password: "password123",
//       imageUrl: "http://example.com/image.jpg",
//       imagePublicId: "image123"
//     };

//     const response = await request(app)
//     .post("/api/students")
//     .send(newStudent);

//     let studentId=response.body.student._id;

//         const updatedStudent = {
//       name: "sri",
//       email: "sri@gmail.com",
//       department: "CSBS",
//       age: 32,
//       password: "password",
//       imageUrl: "http://example.com/image.jpg",
//       imagePublicId: "image123"
//         }

//         //update student
//         const respons=await request(app)
//         .put(`/api/students/${studentId}`)
//         .send(updatedStudent)

//     expect(respons.statusCode).toBe(200);
    
//   })

// });




import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// Agent maintains login cookies
const agent = request.agent(app);

let studentId;

// Unique student data for testing
const testStudent = {
    name: "Kanika S",
    email: `kanika${Date.now()}@gmail.com`,
    department: "cse",
    age: 22,
    password: "kanika123",
    imageUrl: "http://example.com/image.jpg",
    imagePublicId: "image123"
};

// Connect and authenticate before tests
beforeAll(async () => {

    await connectTestDB();

    // Clear old test data once, before tests
    await clearTestDB();

    // Login using an existing test account
    const login = await agent
        .post("/api/students/login")
        .send({
            email: process.env.TEST_EMAIL,
            password: process.env.TEST_PASSWORD
        });

    console.log("Login status:", login.status);
    console.log("Login response:", login.body);

    expect(login.status).toBe(200);

}, 30000);

// Close database after tests
afterAll(async () => {

    await closeTestDB();

}, 30000);


describe("Student API Testing", () => {

    // TEST 1: GET students
    test("GET students", async () => {

        const response = await agent
            .get("/api/students");

        expect(response.statusCode).toBe(200);

    });


//     // TEST 2: POST student
//     test("POST student", async () => {

//         const response = await agent
//             .post("/api/students")
//             .send(testStudent);

//         expect(response.statusCode).toBe(201);

//         expect(response.body.message)
//             .toBe("Student created successfully");

//         expect(response.body.student).toBeDefined();

//         studentId = response.body.student._id;

//     });


//     // TEST 3: PUT student
//     test("PUT student", async () => {

//         // Create student first
//         const newStudent = {
//             ...testStudent,
//             email: `update${Date.now()}@gmail.com`
//         };

//         const createResponse = await agent
//             .post("/api/students")
//             .send(newStudent);

//         expect(createResponse.statusCode).toBe(201);

//         studentId = createResponse.body.student._id;

//         // Update student
//         const updatedStudent = {
//             name: "Kani",
//             email: `kani${Date.now()}@gmail.com`,
//             department: "csbs",
//             age: 22,
//             password: "kanika123",
//             imageUrl: "http://example.com/image.jpg",
//             imagePublicId: "image123"
//         };

//         const updateResponse = await agent
//             .put(`/api/students/${studentId}`)
//             .send(updatedStudent);

//         expect(updateResponse.statusCode).toBe(200);

//     });

});
