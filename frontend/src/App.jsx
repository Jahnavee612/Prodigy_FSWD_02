
import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  IndianRupee,
  LayoutDashboard,
  Search,
  Bell,
  Settings,
  UserPlus,
  X,
  Pencil,
  Trash2
} from "lucide-react";

import { getEmployees } from "./services/employeeService";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: ""
  });

  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await getEmployees();
        setEmployees(data);
      } catch (err) {
        setError("Unable to load employees. Please check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);


  // ===================================
  // HANDLE INPUT CHANGES
  // ===================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };


  // ===================================
  // ADD EMPLOYEE API
  // ===================================

  const handleAddEmployee = async (e) => {
    e.preventDefault();

    setSaving(true);
    setFormError("");

    try {
      const response = await fetch("/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          salary: Number(formData.salary)
        })
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to add employee");
      }

      const updatedEmployees = await getEmployees();

      setEmployees(updatedEmployees);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joining_date: ""
      });

      setShowForm(false);

    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  };


  const handleDeleteEmployee = async (employee) => {

    // Ask for confirmation before deleting
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${employee.first_name} ${employee.last_name}?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `/api/employees/${employee.id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to delete employee");
      }

      // Refresh employee list
      const updatedEmployees = await getEmployees();

      setEmployees(updatedEmployees);

    } catch (error) {
      alert(error.message);
    }
  };



  // ===================================
  // FILTER EMPLOYEES
  // ===================================

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);

    setFormData({
      first_name: employee.first_name,
      last_name: employee.last_name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      salary: String(employee.salary),
      joining_date: employee.joining_date
        ? String(employee.joining_date).slice(0, 10)
        : ""
    });

    setFormError("");
    setShowForm(true);
  };

  const handleUpdateEmployee = async (e) => {
    e.preventDefault();

    setSaving(true);
    setFormError("");

    try {
      const response = await fetch(
        `/api/employees/${editingEmployee.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...formData,
            salary: Number(formData.salary)
          })
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to update employee");
      }

      const updatedEmployees = await getEmployees();

      setEmployees(updatedEmployees);

      setShowForm(false);
      setEditingEmployee(null);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joining_date: ""
      });

    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const fullName =
      `${employee.first_name} ${employee.last_name}`.toLowerCase();

    return (
      fullName.includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase()) ||
      employee.department.toLowerCase().includes(search.toLowerCase())
    );
  });


  const totalPayroll = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  const totalDepartments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="app-container">

      <aside className="sidebar">
        <h2>EMS Portal</h2>

        <nav>
          <a className="active">
            <LayoutDashboard size={18} /> Dashboard
          </a>

          <a>
            <Users size={18} /> Employees
          </a>

          <a>
            <Settings size={18} /> Settings
          </a>
        </nav>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <h2>Dashboard</h2>

          <div className="profile">
            <Bell size={20} />
            <span>Admin</span>
          </div>
        </header>

        <section className="welcome">
          <h1>Welcome Back, Admin!</h1>
          <p>Here's what's happening with your organization today.</p>
        </section>

        <section className="stats-container">

          <div className="stat-card">
            <Users size={28} />
            <h3>Total Employees</h3>
            <h2>{employees.length}</h2>
          </div>

          <div className="stat-card">
            <UserCheck size={28} />
            <h3>Total Departments</h3>
            <h2>{totalDepartments}</h2>
          </div>

          <div className="stat-card">
            <IndianRupee size={28} />
            <h3>Total Monthly Payroll</h3>
            <h2>₹{totalPayroll.toLocaleString("en-IN")}</h2>
          </div>

        </section>

        <section className="employee-section">

          <div className="section-header">
            <h2>Employee Records</h2>

            <button
              className="add-button"
              onClick={() => setShowForm(true)}
            >
              <UserPlus size={18} />
              Add Employee
            </button>
          </div>


          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name, email or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading && (
            <p className="status-message">Loading employees...</p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && (
            <div className="table-container">

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>Joining Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((employee, index) => (
                      <tr key={employee.id ?? employee.email}>
                        <td>{employee.id ?? index + 1}</td>
                        <td>
                          {employee.first_name} {employee.last_name}
                        </td>
                        <td>{employee.email}</td>
                        <td>{employee.phone}</td>
                        <td>{employee.department}</td>
                        <td>{employee.designation}</td>
                        <td>
                          ₹{Number(employee.salary).toLocaleString("en-IN")}
                        </td>
                        <td>
                          {employee.joining_date
                            ? String(employee.joining_date).slice(0, 10)
                            : "-"}
                        </td>
                        <td>
                          <div className="action-buttons">

                            <button
                              className="edit-button"
                              onClick={() => handleEditClick(employee)}
                            >
                              <Pencil size={15} />
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() => handleDeleteEmployee(employee)}
                            >
                              <Trash2 size={15} />
                              Delete
                            </button>

                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9">
                        No employees found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

            </div>
          )}

        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="employee-modal">

              <div className="modal-header">
                <h2>
                  {editingEmployee ? "Edit Employee" : "Add New Employee"}
                </h2>

                <button
                  type="button"
                  className="close-button"
                  onClick={() => {
                    setShowForm(false);
                    setFormError("");
                  }}
                >
                  <X size={22} />
                </button>
              </div>
              <form
                onSubmit={
                  editingEmployee
                    ? handleUpdateEmployee
                    : handleAddEmployee
                }
              >

                <div className="form-grid">

                  <input
                    name="first_name"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    name="last_name"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    name="designation"
                    placeholder="Designation"
                    value={formData.designation}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    type="number"
                    name="salary"
                    placeholder="Monthly Salary"
                    min="0"
                    value={formData.salary}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    type="date"
                    name="joining_date"
                    value={formData.joining_date}
                    onChange={handleInputChange}
                    required
                  />

                </div>

                {formError && (
                  <p className="error-message">{formError}</p>
                )}

                <div className="form-actions">

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingEmployee(null);
                      setFormError("");
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="add-button"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingEmployee
                        ? "Update Employee"
                        : "Save Employee"}
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
