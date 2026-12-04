import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // list | add | edit | details
  const [loading, setLoading] = useState(false);

  const handleLoad = async () => {
    try {
      setLoading(true);
      setStudents(await getStudents());
    } catch (err) {
      alert(err.message + ". Is JSON Server running on port 3001?");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data) => {
    try {
      if (mode === "edit") {
        await updateStudent(selectedStudent.id, data);
        alert("Student updated! Click 'Load Students' to refresh.");
      } else {
        await addStudent(data);
        alert("Student added! Click 'Load Students' to refresh.");
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh.");
    } catch (err) {
      alert(err.message);
    }
  };

  const goList = () => {
    setSelectedStudent(null);
    setMode("list");
  };

  return (
    <div className="app">
      <h1>Student Results</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          loading={loading}
          onLoad={handleLoad}
          onAdd={() => setMode("add")}
          onEdit={(s) => {
            setSelectedStudent(s);
            setMode("edit");
          }}
          onDelete={handleDelete}
          onView={(s) => {
            setSelectedStudent(s);
            setMode("details");
          }}
        />
      )}

      {(mode === "add" || mode === "edit") && (
        <StudentForm
          key={selectedStudent ? selectedStudent.id : "new"}
          student={mode === "edit" ? selectedStudent : null}
          onSave={handleSave}
          onCancel={goList}
        />
      )}

      {mode === "details" && (
        <StudentDetails student={selectedStudent} onBack={goList} />
      )}
    </div>
  );
}

export default App;
