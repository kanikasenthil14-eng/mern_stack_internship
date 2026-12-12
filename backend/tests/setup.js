
import "dotenv/config";
import mongoose from "mongoose";

// Connect to MongoDB test database
export const connectTestDB = async () => {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
        throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const collectionName of Object.keys(collections)) {
        await collections[collectionName].deleteMany({});
    }

    console.log("Test collections cleared");
};

// Disconnect after all tests
export const closeTestDB = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }

    console.log("Test database disconnected");
};






// import mongoose from "mongoose";

// // Connect to MongoDB test database
// export const connectTestDB = async () => {
//     const mongoURI = process.env.MONGO_URI;

//     if (!mongoURI) {
//         throw new Error("MONGO_URI is missing");
//     }

//     await mongoose.connect(mongoURI, {
//         serverSelectionTimeoutMS: 30000
//     });

//     console.log("Test database connected");
// };

// // Clear test data before each test
// export const clearTestDB = async () => {
//     const collections = mongoose.connection.collections;

//     for (const collectionName of Object.keys(collections)) {
//         await collections[collectionName].deleteMany({});
//     }

//     console.log("Test collections cleared");
// };

// // Disconnect after all tests
// export const closeTestDB = async () => {
//     await mongoose.disconnect();

//     console.log("Test database disconnected");
// };




// import mongoose from "mongoose";

// // Connect to MongoDB test database
// export const connectTestDB = async () => {

//   const mongoURI = process.env.MONGO_URI;

//   if (!mongoURI) {
//     throw new Error("MONGO_URI is missing");
//   }

//   await mongoose.connect(mongoURI, {
//     serverSelectionTimeoutMS: 30000
//   });

//   console.log("Test database connected");
// };

// // Clear test data before each test
// export const clearTestDB = async () => {
//   await mongoose.connection.dropDatabase();
// };

// // Disconnect after all tests
// export const closeTestDB = async () => {
//   await mongoose.disconnect();
//   console.log("Test database disconnected");
// };



// // import mongoose from "mongoose";

// // //connect to test database
// // export const connectTestDB=async()=>{
// //     //Connect to MongoDB test database
// //     const mongoURI=process.env.MONGO_URI;

// //     if(!mongoURI){
// //         throw new Error("MONGO_URI is missing");
// //     }
// //     await mongoose.connect(mongoURI,{
// //         serverSelectionTimeoutMS:10000
// //     });
// // };
// // //     await mongoose.connect(
// // //         "mongodb://localhost:27017/test"
// // //     );

// // //     console.log("Test database connected");
// // // };

// // //clear test data
// // export const clearTestDB=async()=>{
// //     await mongoose.connection.dropDatabase();
// // };

// // //Disconnect after testing
// // export const closeTestDB=async()=>{
// //     await mongoose.disconnect();

// //     console.log("Test database disconnected");
// // };