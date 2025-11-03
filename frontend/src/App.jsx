import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

export default function App() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
        🎓 Student Management System
      </h1>
      <AddStudent />
      <StudentList />
    </div>
  );
}
