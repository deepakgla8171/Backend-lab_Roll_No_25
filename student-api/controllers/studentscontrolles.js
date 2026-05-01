let students = [
  { id: 1, name: "Aman", course: "MERN", age: 21 },
  { id: 2, name: "Riya", course: "Data Science", age: 22 },
  { id: 3, name: "Karan", course: "DevOps", age: 23 },
  { id: 4, name: "Sneha", course: "UI/UX", age: 20 }
];

exports.studentscontrolles = (req, res) => {
  res.json(students);
};
exports.getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
};

exports.createStudent = (req, res) => {
  const { name, course, age } = req.body;

  if (!name || !course || !age) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    course,
    age
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added",
    student: newStudent
  });
};

exports.updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, course, age } = req.body;

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = name || student.name;
  student.course = course || student.course;
  student.age = age || student.age;

  res.json({
    message: "Student updated",
    student
  });
};

exports.deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index == -1) {
    return res.status(404).json({ message: "Student not found" });
  }
    
  students.splice(index, 1);

  res.json({ message: "Student deleted" });
};