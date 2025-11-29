// Register.jsx
import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    voterId: "",
    password: "",
    confirmPassword: "",
    state: "",
    city: "",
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

    // simple dummy validation
    if (!formData.fullName || !formData.email || !formData.voterId) {
      alert("Please fill all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }

    // dummy submit
    console.log("Registration data:", formData);
    alert("Dummy registration successful! (No backend connected)");

    // clear form
    setFormData({
      fullName: "",
      email: "",
      voterId: "",
      password: "",
      confirmPassword: "",
      state: "",
      city: "",
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Voter Registration</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label>Full Name*</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Email*</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Voter ID*</label>
          <input
            type="text"
            name="voterId"
            value={formData.voterId}
            onChange={handleChange}
            placeholder="Enter your voter ID"
            style={styles.input}
          />
        </div>

        <div style={styles.fieldRow}>
          <div style={{ ...styles.field, flex: 1, marginRight: "8px" }}>
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state"
              style={styles.input}
            />
          </div>

          <div style={{ ...styles.field, flex: 1, marginLeft: "8px" }}>
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.field}>
          <label>Password*</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Confirm Password*</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter password"
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          Register
        </button>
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
  fieldRow: {
    display: "flex",
    marginBottom: "12px",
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
};

export default Register;
