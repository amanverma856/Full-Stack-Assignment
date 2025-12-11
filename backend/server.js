import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// In-memory DB
let courses = [
  { id: 1, name: "React Basics", enrolled: false },
  { id: 2, name: "Node.js Fundamentals", enrolled: false },
  { id: 3, name: "Full-Stack Crash Course", enrolled: false }
];

// GET /courses
app.get("/courses", (req, res) => {
  res.json(courses);
});

// POST /courses/:id/enroll
app.post("/courses/:id/enroll", (req, res) => {
  const id = Number(req.params.id);
  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  course.enrolled = true;
  res.json({ message: "Enrolled successfully", course });
});

// Homepage route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
