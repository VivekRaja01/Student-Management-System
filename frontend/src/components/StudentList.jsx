import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
    status: "",
  });

  const fetchStudents = async () => {
    const res = await axios.get(`http://localhost:5000/api/students?search=${search}`);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, [search]);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData(student);
  };

  const handleUpdate = async (id) => {
    await axios.put(`http://localhost:5000/api/students/${id}`, formData);
    setEditingId(null);
    fetchStudents();
  };

  return (
    <div>
      <input
        placeholder="🔍 Search by name or course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 border-violet-500 mb-4 w-full rounded"
      />

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Age</th>
            <th className="border p-2">Course</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id} className="text-center">
              {editingId === student._id ? (
                <>
                  <td className="border p-2">
                    <input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) =>
                        setFormData({ ...formData, age: e.target.value })
                      }
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      value={formData.course}
                      onChange={(e) =>
                        setFormData({ ...formData, course: e.target.value })
                      }
                    />
                  </td>
                  <td className="border p-2">
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value })
                      }
                    >
                      <option value="registered">Registered</option>
                      <option value="in-progress">In Progress</option>
                      <option value="finished">Finished</option>
                      <option value="graduated">Graduated</option>
                      <option value="active">Active</option>
                      <option value="passed">Passed</option>
                      <option value="certified">Certified</option>
                    </select>
                  </td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleUpdate(student._id)}
                      className="bg-green-500  hover:bg-green-600 text-white px-2 py-1 mr-2 rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-400  hover:bg-gray-500 text-white px-2 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td className="border p-2">{student.name}</td>
                  <td className="border p-2">{student.age}</td>
                  <td className="border p-2">{student.course}</td>
                  <td className="border p-2">{student.status}</td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleEdit(student)}
                      className="bg-yellow-400  hover:bg-yellow-500 text-white px-2 py-1 mr-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student._id)}
                      className="bg-red-500  hover:bg-red-600 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
