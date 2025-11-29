// Contact.jsx
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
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

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all the required fields.");
      return;
    }

    console.log("Contact form data:", formData);
    alert(
      "Thank you for contacting us! (Dummy submission – no backend connected.)"
    );

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        {/* Heading */}
        <h2 style={styles.title}>Contact</h2>
        <p style={styles.subtitle}>
          This page provides the contact details related to the{" "}
          <strong>Online Voting System</strong> developed as an MCA 4th semester
          project. You can use the form below (dummy) to share feedback or
          queries about the system.
        </p>

        <div style={styles.contentGrid}>
          {/* Left: Contact Information */}
          <div style={styles.infoBox}>
            <h3 style={styles.sectionTitle}>Project Details</h3>
            <p style={styles.infoText}>
              <strong>Project Title:</strong> Online Voting System
            </p>
            <p style={styles.infoText}>
              <strong>Course:</strong> MCA 4th Semester
            </p>
            <p style={styles.infoText}>
              <strong>Institute:</strong> SRM Institute of Science and
              Technology (SRMIST)
            </p>

            <h3 style={{ ...styles.sectionTitle, marginTop: "16px" }}>
              Project Developer
            </h3>
            <p style={styles.infoText}>
              <strong>Name:</strong> Priya Singh
            </p>
            <p style={styles.infoText}>
              <strong>Role:</strong> MCA Student / Developer
            </p>
            <p style={styles.infoText}>
              <strong>Email:</strong> priya.singh@example.com
              <br />
              <span style={styles.smallNote}>
                (You can replace this with your actual email ID.)
              </span>
            </p>

            <h3 style={{ ...styles.sectionTitle, marginTop: "16px" }}>
              Project Guide
            </h3>
            <p style={styles.infoText}>
              <strong>Name:</strong> Dr. Babu
            </p>
            <p style={styles.infoText}>
              <strong>Designation:</strong> Project Guide / Faculty Mentor
            </p>

            <p style={{ ...styles.infoText, marginTop: "16px" }}>
              For any academic queries related to this project, students and
              faculty members may contact the project developer or guide through
              the provided email details.
            </p>
          </div>

          {/* Right: Contact Form */}
          <div style={styles.formBox}>
            <h3 style={styles.sectionTitle}>Contact Form (Demo)</h3>
            <p style={styles.formSubtitle}>
              This is a demo contact form created for the project interface.
              Submissions from this form are not actually sent to any server.
            </p>

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>
                  Name<span style={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Email<span style={styles.required}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject (optional)"
                  value={formData.subject}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Message<span style={styles.required}>*</span>
                </label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Write your message or feedback"
                  value={formData.message}
                  onChange={handleChange}
                  style={{ ...styles.input, resize: "vertical" }}
                ></textarea>
              </div>

              <button type="submit" style={styles.button}>
                Submit (Demo)
              </button>

              <p style={styles.formNote}>
                Note: This contact form is for demonstration only. In a full
                implementation, the form data would be sent to a backend or
                email service for further processing.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    maxWidth: "1000px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    color: "#1a237e",
  },
  subtitle: {
    marginTop: "8px",
    fontSize: "14px",
    color: "#555",
    lineHeight: 1.5,
  },
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "1.1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  },
  infoBox: {
    backgroundColor: "#f5f7ff",
    padding: "16px",
    borderRadius: "8px",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "16px",
    color: "#1a237e",
  },
  infoText: {
    marginTop: "8px",
    fontSize: "14px",
    color: "#444",
    lineHeight: 1.5,
  },
  smallNote: {
    fontSize: "11px",
    color: "#777",
  },
  formBox: {
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    backgroundColor: "#fafafa",
  },
  formSubtitle: {
    marginTop: "6px",
    fontSize: "13px",
    color: "#666",
    lineHeight: 1.5,
  },
  form: {
    marginTop: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "13px",
    color: "#333",
  },
  required: {
    color: "red",
    marginLeft: "2px",
  },
  input: {
    marginTop: "4px",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "13px",
  },
  button: {
    marginTop: "6px",
    padding: "8px 14px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#1a237e",
    color: "#ffffff",
    fontSize: "14px",
    cursor: "pointer",
    alignSelf: "flex-start",
  },
  formNote: {
    marginTop: "8px",
    fontSize: "12px",
    color: "#777",
  },
};

export default Contact;
