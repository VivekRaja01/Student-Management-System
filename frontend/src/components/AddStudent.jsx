import axios from "axios";
import { useState } from "react";

export default function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
    status: "registered", // default matches your backend dropdown
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/students", formData);
      alert("✅ Student added successfully!");
      setFormData({ name: "", age: "", course: "", status: "registered" });
      window.location.reload();
    } catch (err) {
      console.error("❌ Error adding student:", err.response?.data || err.message);
      alert("❌ Failed to add student!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap gap-3 mb-4 justify-center items-center"
    >
      {/* Name */}
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        className="border p-2 border-green-600 rounded w-40"
        required
      />

      {/* Age */}
      <input
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        placeholder="Age"
        className="border p-2 border-green-600 rounded w-20"
        required
      />

      {/* Course */}
      <select
        name="course"
        value={formData.course}
        onChange={handleChange}
        className="border p-2 border-green-600 rounded w-44"
        required
      >
        <option value="">Select Course</option>
        <option value="web-development">Web Development</option>
        <option value="mern-stack">MERN Stack</option>
        <option value="data-science">Data Science</option>
        <option value="ai-ml">Artificial Intelligence & Machine Learning</option>
        <option value="cyber-security">Cyber Security</option>
        <option value="cloud-computing">Cloud Computing</option>
        <option value="ui-ux">UI/UX Design</option>
        <option value="devops">DevOps</option>
        <option value="python-programming">Python Programming</option>
        <option value="java-fullstack">Java Full Stack</option>
      </select>

      {/* Status */}
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="border p-2 border-green-600 rounded w-40"
        required
      >
        <option value="registered">Registered</option>
        <option value="in-progress">In Progress</option>
        <option value="finished">Finished</option>
        <option value="graduated">Graduated</option>
        <option value="active">Active</option>
        <option value="passed">Passed</option>
        <option value="certified">Certified</option>
      </select>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-600 hover:bg-orange-400 text-white px-5 py-2 rounded transition duration-300"
      >
        ➕ Add Student
      </button>
    </form>
  );
}
