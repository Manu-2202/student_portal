import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "student_portal";

export let db;

async function connectDB() {
  try {
    await client.connect();
    console.log("MongoDB Connected Successfully");
    db = client.db(dbName);
  } catch (err) {
    console.error("DB Error:", err);
  }
}

export default connectDB;
