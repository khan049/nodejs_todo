import mongoose from "mongoose";


export const connectDB = () => {
  mongoose
    .connect(process.env.MONGODB_URI, {
      dbName: "backendapi",
    })
    .then(() => {
      console.log("connected successfully to DB");
    })
    .catch((error) => {
      console.error("Error connecting to the database:", error);
    });
};

export default connectDB;