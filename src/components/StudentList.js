import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {

  const { addFavourite } = useContext(StudentContext);

  const students = [
    { id: 101, name: "Vaishnavi" },
    { id: 102, name: "Ravi" },
    { id: 103, name: "Priya" },
    { id: 104, name: "Rahul" },
    { id: 105, name: "Deepak" },
  ];

  return (
    <div className="container">
      <h2>Student List</h2>

      {students.map((student) => (
        <div className="card" key={student.id}>
          <h3>{student.name}</h3>

          <p>Roll No : {student.id}</p>

          <button onClick={() => addFavourite(student)}>
            Add to Favourite
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;