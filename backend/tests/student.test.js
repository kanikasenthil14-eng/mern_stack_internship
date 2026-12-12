

import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// Connect to test database
beforeAll(async () => {
    await connectTestDB();
}, 30000);

// Clear test collections before every test
beforeEach(async () => {
    await clearTestDB();
});

// Disconnect after all tests
afterAll(async () => {
    await closeTestDB();
}, 30000);

// Student test data
const newStudent = {
    name: "mano",
    email: "mano@gmail.com",
    department: "CSE",
    age: 22,
    password: "password123",
    imageUrl: "http://example.com/image.jpg",
    imagePublicId: "image123"
};

describe("Student API Testing", () => {

    // TEST 1: GET Students
    test("GET students", async () => {

        const response = await request(app)
            .get("/api/students");

        expect(response.statusCode).toBe(200);
    });

    // TEST 2: POST Student
    test("POST student", async () => {

        const response = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(response.statusCode).toBe(201);

        expect(response.body.message)
            .toBe("Student created successfully");

        expect(response.body.student).toBeDefined();
    });

    // TEST 3: PUT Student
    test("PUT student", async () => {

        // Create student first
        const createResponse = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        expect(studentId).toBeDefined();

        // Updated student details
        const updatedStudent = {
            name: "suba",
            email: "suba@gmail.com",
            department: "CSE",
            age: 22,
            password: "password123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Update student
        const response = await request(app)
            .put(`/api/students/${studentId}`)
            .send(updatedStudent);

        expect(response.statusCode).toBe(200);
    });

    // TEST 4: DELETE Student
    test("DELETE student", async () => {

        // Create student first
        const createResponse = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        expect(studentId).toBeDefined();

        // Delete student
        const response = await request(app)
            .delete(`/api/students/${studentId}`);

        expect(response.statusCode).toBe(200);
    });

});













// import mongoose from "mongoose";
// import request from "supertest";
// import app from "../app.js";
// import connectDB from "../config/db.js";
// import dotenv from "dotenv";
// import { Console } from "winston/lib/winston/transports/index.js";

// dotenv.config();

// // //run before all tests
// // beforeAll(async () => {
// //     await connectDB();
// // },15000);//,15000

// // //Runs after all tests
// // afterAll(async () =>{
// //     await mongoose.disconnect();
// // })

// describe("Student API Testing",()=>{
//     //test 1 : public API
//     test("GET/api/students should return success",async ()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });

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
