import { useState, useEffect } from "react";
import Control from "./Control";
import StudentTable from "./StudentTable";
import StudentForm from "./StudentForm";

export interface Student {
  id: string;
  code: string;
  name: string;
  age: number;
  gender: string;
  birthday: string;
  birthplace: string;
  address: string;
}

const LS_KEY = "students";

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      setStudents(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(students));
  }, [students]);

  const handleSave = (student: Student) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === student.id ? student : s))
      );
      setEditingStudent(null);
    } else {
      setStudents((prev) => [
        ...prev,
        { ...student, id: Date.now().toString() },
      ]);
    }
    setViewingStudent(null);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setViewingStudent(null);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleView = (student: Student) => {
    setViewingStudent(student);
    setEditingStudent(null);
  };

  return (
    <div className="row">
      <div className="col-lg-7 grid-margin stretch-card">
        <div className="card">
          <Control />
          <StudentTable
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
          />
        </div>
      </div>
      <div className="col-5 grid-margin">
        <div className="card">
          <StudentForm
            onSave={handleSave}
            editingStudent={editingStudent}
            viewingStudent={viewingStudent}
          />
        </div>
      </div>
    </div>
  );
}
