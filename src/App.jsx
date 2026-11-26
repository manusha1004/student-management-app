import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Arun Kumar", course: "B.Tech IT", email: "arun@gmail.com" },
    { id: 2, name: "Priya S", course: "B.E CSE", email: "priya@gmail.com" },
    { id: 3, name: "Rahul M", course: "B.Tech AI", email: "rahul@gmail.com" }
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");

  function addStudent(e) {
    e.preventDefault();

    if (!name.trim() || !course.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }

    setStudents([...students, {
      id: Date.now(), name, course, email
    }]);

    setName("");
    setCourse("");
    setEmail("");
  }

  function deleteStudent(id) {
    setStudents(students.filter(s => s.id !== id));
  }

  function editStudent(student) {
    const updatedName = prompt("Enter new student name", student.name);
    if (updatedName && updatedName.trim()) {
      setStudents(students.map(s =>
        s.id === student.id ? { ...s, name: updatedName.trim() } : s
      ));
    }
  }

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 EduManage</h2>
        <p className="menu-title">MAIN MENU</p>
        <div className="menu active">▦ Dashboard</div>
        <div className="menu">👨‍🎓 Students</div>
        <div className="menu">📝 Registration</div>
        <div className="sidebar-bottom">Student Management System</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="welcome">WELCOME BACK!</p>
            <h1>Student Dashboard</h1>
            <p className="subtitle">Manage your students in one place.</p>
          </div>
          <div className="profile">M</div>
        </header>

        <section className="stats">
          <div className="stat-card purple">
            <span>Total Students</span>
            <h2>{students.length}</h2>
            <p>Registered students</p>
          </div>

          <div className="stat-card green">
            <span>Active Students</span>
            <h2>{students.length}</h2>
            <p>Currently active</p>
          </div>

          <div className="stat-card orange">
            <span>Courses</span>
            <h2>{new Set(students.map(s => s.course)).size}</h2>
            <p>Different courses</p>
          </div>
        </section>

        <section className="panel">
          <h2>➕ Register New Student</h2>
          <p className="subtitle">Enter student details below.</p>

          <form onSubmit={addStudent}>
            <label>Student Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter full name" />

            <label>Course</label>
            <input value={course} onChange={e => setCourse(e.target.value)} placeholder="e.g. B.Tech IT" />

            <label>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="student@email.com" />

            <button type="submit">+ Add Student</button>
          </form>
        </section>

        <section className="panel">
          <div className="table-heading">
            <div>
              <h2>Student Directory</h2>
              <p className="subtitle">Manage registered students.</p>
            </div>
            <input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search students..." />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(student => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.course}</td>
                    <td>{student.email}</td>
                    <td>
                      <button className="edit" onClick={() => editStudent(student)}>Edit</button>
                      <button className="delete" onClick={() => deleteStudent(student.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan="4">No students found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>© 2026 EduManage | Student Management System</footer>
      </main>
    </div>
  );
}

export default App;