// Login.jsx
import React, { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    voterId: "",
    password: "",
    role: "voter", // voter or admin
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.voterId || !formData.password) {
      alert("Please enter Voter ID and Password.");
      return;
    }

    // dummy login
    console.log("Login data:", formData);
    alert(`Dummy login successful as ${formData.role}! (No backend connected)`);

    // clear form
    setFormData({
      voterId: "",
      password: "",
      role: "voter",
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Online Voting System - Login</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label>Select Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="voter">Voter</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div style={styles.field}>
          <label>Voter ID / Admin ID</label>
          <input
            type="text"
            name="voterId"
            value={formData.voterId}
            onChange={handleChange}
            placeholder="Enter your ID"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p style={styles.note}>
          *This is a dummy login screen for project demonstration. No real
          authentication is implemented.
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "16px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  field: {
    marginBottom: "12px",
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
  },
  input: {
    marginTop: "4px",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    marginTop: "12px",
    padding: "10px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  note: {
    marginTop: "10px",
    fontSize: "12px",
    color: "#555",
    textAlign: "center",
  },
};

export default Login;
