// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "../src/pages/auth/Login";
import Register from "../src/pages/auth/Register";
import ElectionDetails from "./pages/elections/ElectionDetails";
import Results from "./pages/elections/Results";
import Contact from "./pages/elections/Contact";

const App = () => {
  return (
      <div style={styles.appContainer}>
        {/* Navbar */}
        <header style={styles.navbar}>
          <div style={styles.logoSection}>
            <span style={styles.logoTitle}>Online Voting System</span>
            <span style={styles.logoSubtitle}>MCA 4th Semester Project</span>
          </div>

          <nav style={styles.navLinks}>
            <Link to="/" style={styles.navLink}>
              Home
            </Link>
            <Link to="/elections" style={styles.navLink}>
              Elections
            </Link>
            <Link to="/results" style={styles.navLink}>
              Results
            </Link>
            <Link to="/about" style={styles.navLink}>
              About
            </Link>
            <Link to="/contact" style={styles.navLink}>
              Contact
            </Link>
          </nav>

          <div style={styles.authButtons}>
            <Link to="/login" style={styles.outlineButton}>
              Login
            </Link>
            <Link to="/register" style={styles.primaryButton}>
              Register
            </Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main style={styles.main}>
          <Routes>
            <Route
              path="/"
              element={
                <div style={styles.card}>
                  <h2>Welcome to Online Voting System</h2>
                  <p>
                    This application is a demo implementation of an{" "}
                    <strong>Online Voting System</strong> developed as part of
                    the MCA 4th semester project.
                  </p>
                  <p>
                    Use the navigation bar above to explore sections like{" "}
                    <em>Elections</em>, <em>Results</em>, <em>About</em>, and{" "}
                    <em>Contact</em>, or click on <em>Login</em> /{" "}
                    <em>Register</em> to access the respective screens.
                  </p>
                </div>
              }
            />

            {/* Placeholder routes for now */}
            <Route
              path="/elections"
              element={
                <ElectionDetails/>
              }
            />

            <Route
              path="/results"
              element={
                <Results/>
              }
            />

            <Route
              path="/about"
              element={
                <div style={styles.card}>
                  <h2>About</h2>
                  <p>
                    The Online Voting System is designed to provide a secure and
                    convenient platform for conducting elections digitally.
                    Developed as an MCA 4th semester project.
                  </p>
                </div>
              }
            />

            <Route
              path="/contact"
              element={
                <Contact/>
              }
            />

            {/* Actual screens */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer style={styles.footer}>
          <p>© {new Date().getFullYear()} Online Voting System | MCA Project</p>
        </footer>
      </div>
  );
};

const styles = {
  appContainer: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
  },

  // Navbar styles
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 24px",
    backgroundColor: "#1a237e",
    color: "#ffffff",
    gap: "16px",
    flexWrap: "wrap",
  },
  logoSection: {
    display: "flex",
    flexDirection: "column",
  },
  logoTitle: {
    fontSize: "18px",
    fontWeight: "bold",
  },
  logoSubtitle: {
    fontSize: "12px",
    opacity: 0.9,
  },
  navLinks: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center",
    flex: 1,
  },
  navLink: {
    background: "transparent",
    border: "none",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "14px",
    padding: "6px 10px",
    textDecoration: "none",
  },
  authButtons: {
    display: "flex",
    gap: "8px",
  },
  outlineButton: {
    padding: "6px 12px",
    backgroundColor: "transparent",
    color: "#ffffff",
    borderRadius: "4px",
    border: "1px solid #ffffff",
    cursor: "pointer",
    fontSize: "13px",
    textDecoration: "none",
  },
  primaryButton: {
    padding: "6px 12px",
    backgroundColor: "#ffca28",
    color: "#1a237e",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
    textDecoration: "none",
  },

  // Main content
  main: {
    flex: 1,
    padding: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    maxWidth: "700px",
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    lineHeight: 1.6,
  },

  // Footer
  footer: {
    textAlign: "center",
    padding: "10px 0",
    backgroundColor: "#e0e0e0",
    fontSize: "12px",
  },
};

export default App;
