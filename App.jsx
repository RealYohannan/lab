import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: ""
  });

  const [message, setMessage] = useState("");

  const API_URL = "http://localhost:5000";

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${API_URL}/emp`);
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async () => {

    if (!form.name || !form.email || !form.department) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/emp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setMessage("Employee added successfully ✅");
        setForm({ name: "", email: "", department: "" });
        fetchEmployees();
      }

    } catch {
      setMessage("Error adding employee");
    }
  };

  return (

    <div className="container">

      <h1 className="title">Employee Management System</h1>

      <div className="form-card">

        <h2>Add Employee</h2>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <button onClick={handleSubmit}>Add Employee</button>

        {message && <p className="msg">{message}</p>}

      </div>

      <div className="table-card">

        <h2>Employee List</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
            </tr>
          </thead>

          <tbody>

            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;