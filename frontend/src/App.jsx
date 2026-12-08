
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://studenthub-z9pn.onrender.com/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    city: "",
  });

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data.data || []);
    } catch (error) {
      console.error("GET Error:", error.response?.data || error.message);
      showToast("Unable to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      age: "",
      course: "",
      city: "",
    });
    setEditId(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editId) {
        await axios.patch(`${API_URL}/${editId}`, formData);
        showToast("Student updated successfully");
      } else {
        await axios.post(API_URL, formData);
        showToast("Student added successfully");
      }

      await fetchStudents();
      resetForm();
    } catch (error) {
      console.error("Submit Error:", error.response?.data || error.message);
      showToast(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (student) => {
    setEditId(student._id);
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course,
      city: student.city,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchStudents();
      showToast("Student deleted successfully");
    } catch (error) {
      console.error("Delete Error:", error.response?.data || error.message);
      showToast("Unable to delete student");
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course} ${student.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const courses = [...new Set(students.map((s) => s.course).filter(Boolean))];
  const cities = [...new Set(students.map((s) => s.city).filter(Boolean))];

  const courseCounts = courses
    .map((course) => ({
      name: course,
      count: students.filter((s) => s.course === course).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const maxCourseCount = Math.max(
    ...courseCounts.map((item) => item.count),
    1
  );

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>Student<span>Hub</span></h2>
            <p>MANAGEMENT SYSTEM</p>
          </div>
        </div>

        <div className="menu-heading">WORKSPACE</div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Overview
          </a>
          <a href="#analytics" className="nav-link">
            <span>▥</span> Analytics
          </a>
          <a href="#students" className="nav-link">
            <span>♙</span> Students
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div className="profile-details">
            <h4>Administrator</h4>
            <p>Workspace Admin</p>
          </div>
          <span className="profile-menu">•••</span>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-content">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <b>/</b>
            <strong>Overview</strong>
          </div>

          <div className="topbar-right">
            <div className="live-status">
              <span></span> System Online
            </div>
            <div className="topbar-avatar">A</div>
          </div>
        </header>

        {/* PAGE TITLE */}
        <section className="page-heading" id="dashboard">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Dashboard Overview</h1>
            <p className="page-subtitle">
              Track, manage and understand your student community.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            <span>＋</span> Add New Student
          </button>
        </section>

        {/* HERO */}
        <section className="hero-banner">
          <div className="hero-content">
            <span className="hero-label">STUDENTHUB WORKSPACE</span>
            <h2>Build a smarter learning community.</h2>
            <p>
              Everything you need to manage your students, all in one place.
            </p>
            <button
              className="hero-btn"
              onClick={() =>
                document.getElementById("students")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Students <span>→</span>
            </button>
          </div>
          <div className="hero-art">
            <div className="art-circle circle-one"></div>
            <div className="art-circle circle-two"></div>
            <div className="art-card">
              <div className="art-card-icon">♙</div>
              <div className="art-card-line"></div>
              <div className="art-card-line short"></div>
              <div className="art-card-bottom">
                <span></span><span></span><span></span>
              </div>
            </div>
            <div className="art-orbit">✦</div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon purple">♙</div>
              <span className="stat-tag">ALL TIME</span>
            </div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <div className="stat-bottom">
              <span className="stat-dot purple-dot"></span>
              Registered students
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon blue">▤</div>
              <span className="stat-tag">DIVERSITY</span>
            </div>
            <p>Active Courses</p>
            <h2>{courses.length}</h2>
            <div className="stat-bottom">
              <span className="stat-dot blue-dot"></span>
              Different courses
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon orange">⌖</div>
              <span className="stat-tag">LOCATIONS</span>
            </div>
            <p>Cities Reached</p>
            <h2>{cities.length}</h2>
            <div className="stat-bottom">
              <span className="stat-dot orange-dot"></span>
              Student locations
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon green">✓</div>
              <span className="stat-tag">DATABASE</span>
            </div>
            <p>Records Loaded</p>
            <h2>{students.length}</h2>
            <div className="stat-bottom">
              <span className="stat-dot green-dot"></span>
              Live database records
            </div>
          </div>
        </section>

        {/* ANALYTICS */}
        <section className="analytics-grid" id="analytics">
          <div className="panel course-panel">
            <div className="panel-heading">
              <div>
                <p className="panel-kicker">INSIGHTS</p>
                <h2>Course Distribution</h2>
              </div>
              <span className="panel-icon">▥</span>
            </div>

            {courseCounts.length === 0 ? (
              <div className="chart-empty">
                <div>▤</div>
                <p>No course data available yet</p>
                <span>Add students to see course distribution.</span>
              </div>
            ) : (
              <div className="course-chart">
                {courseCounts.map((item, index) => (
                  <div className="course-row" key={item.name}>
                    <div className="course-label">
                      <span>{item.name}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className="bar-track">
                      <div
                        className={`bar-fill bar-${index}`}
                        style={{
                          width: `${(item.count / maxCourseCount) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel summary-panel">
            <div className="panel-heading">
              <div>
                <p className="panel-kicker">AT A GLANCE</p>
                <h2>Workspace Summary</h2>
              </div>
              <span className="panel-icon">✧</span>
            </div>

            <div className="summary-total">
              <div>
                <span>Total registered</span>
                <h3>{students.length}</h3>
              </div>
              <div className="summary-symbol">♙</div>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-item">
              <span>Unique courses</span>
              <strong>{courses.length}</strong>
            </div>
            <div className="summary-item">
              <span>Unique cities</span>
              <strong>{cities.length}</strong>
            </div>
            <div className="summary-item">
              <span>Average student age</span>
              <strong>
                {students.length
                  ? (
                      students.reduce((sum, s) => sum + Number(s.age || 0), 0) /
                      students.length
                    ).toFixed(1)
                  : "—"}
              </strong>
            </div>
          </div>
        </section>

        {/* ADD / EDIT FORM */}
        {showForm && (
          <section className="form-section">
            <div className="form-header">
              <div>
                <p className="panel-kicker">
                  STUDENT MANAGEMENT
                </p>
                <h2>{editId ? "Update Student" : "Add New Student"}</h2>
                <p>Fill in the details below to continue.</p>
              </div>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="student-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  minLength="3"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  min="18"
                  max="60"
                  required
                />
              </div>

              <div className="form-group">
                <label>Course</label>
                <input
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="e.g. BCA"
                  required
                />
              </div>

              <div className="form-group">
                <label>City</label>
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-btn" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editId
                    ? "Save Changes"
                    : "Create Student"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* STUDENT TABLE */}
        <section className="panel students-panel" id="students">
          <div className="table-heading">
            <div>
              <p className="panel-kicker">DIRECTORY</p>
              <h2>All Students</h2>
              <p>Manage and organize your student records.</p>
            </div>

            <div className="table-tools">
              <div className="search-box">
                <span>⌕</span>
                <input
                  placeholder="Search students..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button
                className="table-add-btn"
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
              >
                ＋ Add
              </button>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL ADDRESS</th>
                  <th>AGE</th>
                  <th>COURSE</th>
                  <th>CITY</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      Loading students...
                    </td>
                  </tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      {search ? "No matching students found" : "No students found"}
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>
                        <div className="student-info">
                          <div className="student-avatar">
                            {student.name?.charAt(0).toUpperCase()}
                          </div>
                          <strong>{student.name}</strong>
                        </div>
                      </td>
                      <td>{student.email}</td>
                      <td>{student.age}</td>
                      <td>
                        <span className="course-badge">{student.course}</span>
                      </td>
                      <td>{student.city}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span>
              Showing <strong>{filteredStudents.length}</strong> of{" "}
              <strong>{students.length}</strong> students
            </span>
            <span className="table-live">
              <i></i> Live data
            </span>
          </div>
        </section>

        <footer className="footer">
          <span>StudentHub</span> · Student Management Workspace · 2026
        </footer>
      </main>

      {toast && <div className="toast-message">✓ {toast}</div>}
    </div>
  );
}

export default App;
