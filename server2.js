import express from "express";
import mongoose from "mongoose";

const app = express();

app.use(express.json());



async function connect() {
  await mongoose.connect(
    "mongodb+srv://prajwalghule202020_db_user:P6JtTmG7qFABUIIf@cluster0.ycrsfg9.mongodb.net/",
  );

  console.log("Database Ready!!");
}

connect().catch((err) => {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1);
});



const addmissionSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String,
  marks: Number,
  status: String,
});

const Addmission = mongoose.model("Addmission", addmissionSchema);



app.post("/post", async (req, res) => {
  const { name, email, course, marks, status } = req.body;

  if (
    !name ||
    !email ||
    !course ||
    marks === undefined ||
    marks === null ||
    !status
  ) {
    return res.status(400).json({ message: "All fields are required!!" });
  }

  try {
    const existing = await Addmission.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "Email already exists!!" });
    }

    await Addmission.create({
      name,
      email,
      course,
      marks,
      status,
    });

    return res.json({
      message: "Inserted successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Server error",
    });
  }
});



app.get("/get", async (req, res) => {
  const all = await Addmission.find({});

  res.status(200).json(all);
});



app.put("/put", async (req, res) => {
  const { email, ...data } = req.body;

  const updated = await Addmission.findOneAndUpdate({ email }, data, {
    new: true,
  });

  res.status(200).json(updated);
});



app.listen(3000, () => {
  console.log("Server is running ....");
});


// npm install express mongoose
// mongodb+srv://prajwalghule202020_db_user:P6JtTmG7qFABUIIf@cluster0.ycrsfg9.mongodb.net/

//MONGO_URI=mongodb://admin:password123@localhost:27017/collegeDB?authSource=admin

//docker run -d --name college-mongo -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password123 -e MONGO_INITDB_DATABASE=collegeDB -v mongo-data:/data/db --restart unless-stopped mongo:7