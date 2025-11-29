// ElectionDetails.jsx
import React, { useState } from "react";

const ElectionDetails = () => {
  // dummy election data
  const [election] = useState({
    title: "Student Council Election 2025",
    description:
      "This election is being conducted to select the Student Council members for the academic year 2025-2026.",
    status: "Ongoing", // "Upcoming" | "Ongoing" | "Completed"
    startDate: "2025-02-01",
    endDate: "2025-02-05",
    totalCandidates: 4,
    totalVoters: 350,
  });

  const [candidates] = useState([
    {
      id: 1,
      name: "Amit Kumar",
      party: "Unity Group",
      symbol: "⭐",
      description: "Focus on academic support, workshops, and student welfare.",
    },
    {
      id: 2,
      name: "Neha Sharma",
      party: "Progress Team",
      symbol: "📘",
      description: "Emphasis on cultural events, fests, and clubs.",
    },
    {
      id: 3,
      name: "Rahul Verma",
      party: "Vision Panel",
      symbol: "🎯",
      description: "Plans to improve campus facilities and infrastructure.",
    },
    {
      id: 4,
      name: "Priya Singh",
      party: "Future Leaders",
      symbol: "🌿",
      description: "Focus on mental health, counseling, and inclusive activities.",
    },
  ]);

  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = (candidateId) => {
    if (hasVoted) {
      alert("You have already cast your vote in this election. (Dummy check)");
      return;
    }

    setSelectedCandidateId(candidateId);
    setHasVoted(true);
    alert("Vote recorded successfully! (Dummy functionality for demo only)");
  };

  const getStatusColor = (status) => {
    if (status === "Ongoing") return "#2e7d32";
    if (status === "Upcoming") return "#f9a825";
    if (status === "Completed") return "#616161";
    return "#424242";
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        {/* Election Header */}
        <div style={styles.headerSection}>
          <div>
            <h2 style={styles.title}>{election.title}</h2>
            <p style={styles.subtitle}>{election.description}</p>
          </div>
          <div style={styles.statusBox}>
            <span style={styles.statusLabel}>Status:</span>
            <span
              style={{
                ...styles.statusValue,
                backgroundColor: getStatusColor(election.status),
              }}
            >
              {election.status}
            </span>
          </div>
        </div>

        {/* Election Info */}
        <div style={styles.infoRow}>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Start Date</span>
            <span style={styles.infoValue}>{election.startDate}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>End Date</span>
            <span style={styles.infoValue}>{election.endDate}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Total Candidates</span>
            <span style={styles.infoValue}>{election.totalCandidates}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Total Registered Voters</span>
            <span style={styles.infoValue}>{election.totalVoters}</span>
          </div>
        </div>

        {/* Candidates Section */}
        <h3 style={styles.sectionTitle}>Candidates</h3>
        <p style={styles.sectionSubtitle}>
          Select your preferred candidate and cast your vote.  
          (This is a dummy voting screen for project demonstration.)
        </p>

        <div style={styles.candidatesGrid}>
          {candidates.map((candidate) => (
            <div key={candidate.id} style={styles.candidateCard}>
              <div style={styles.candidateHeader}>
                <div style={styles.candidateSymbol}>{candidate.symbol}</div>
                <div>
                  <h4 style={styles.candidateName}>{candidate.name}</h4>
                  <p style={styles.candidateParty}>{candidate.party}</p>
                </div>
              </div>
              <p style={styles.candidateDescription}>{candidate.description}</p>

              <button
                style={{
                  ...styles.voteButton,
                  backgroundColor:
                    selectedCandidateId === candidate.id ? "#2e7d32" : "#1a237e",
                  opacity: election.status === "Ongoing" ? 1 : 0.6,
                  cursor:
                    election.status === "Ongoing" ? "pointer" : "not-allowed",
                }}
                onClick={() =>
                  election.status === "Ongoing" && handleVote(candidate.id)
                }
                disabled={election.status !== "Ongoing"}
              >
                {selectedCandidateId === candidate.id && hasVoted
                  ? "Voted"
                  : "Vote"}
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p style={styles.noteText}>
          Note: This screen is part of the <strong>Online Voting System</strong>{" "}
          project and demonstrates the user interface for viewing election
          details and casting a vote. No real backend or database connection is
          implemented here.
        </p>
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
    maxWidth: "900px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  headerSection: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "flex-start",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    color: "#1a237e",
  },
  subtitle: {
    marginTop: "6px",
    fontSize: "14px",
    color: "#555",
    lineHeight: 1.5,
  },
  statusBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "6px",
  },
  statusLabel: {
    fontSize: "12px",
    color: "#ccc",
  },
  statusValue: {
    fontSize: "13px",
    color: "#ffffff",
    padding: "6px 10px",
    borderRadius: "20px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  infoRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    marginTop: "12px",
    marginBottom: "20px",
  },
  infoItem: {
    flex: "1 1 180px",
    backgroundColor: "#f3f4ff",
    padding: "10px 12px",
    borderRadius: "6px",
  },
  infoLabel: {
    fontSize: "11px",
    color: "#555",
    textTransform: "uppercase",
  },
  infoValue: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#1a237e",
    display: "block",
    marginTop: "4px",
  },
  sectionTitle: {
    marginTop: "10px",
    marginBottom: "4px",
    fontSize: "18px",
    color: "#1a237e",
  },
  sectionSubtitle: {
    marginTop: 0,
    marginBottom: "12px",
    fontSize: "13px",
    color: "#666",
  },
  candidatesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  candidateCard: {
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "140px",
  },
  candidateHeader: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "8px",
  },
  candidateSymbol: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#e8eaf6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
  },
  candidateName: {
    margin: 0,
    fontSize: "15px",
    fontWeight: "bold",
  },
  candidateParty: {
    margin: 0,
    fontSize: "12px",
    color: "#555",
  },
  candidateDescription: {
    fontSize: "13px",
    color: "#555",
    marginBottom: "10px",
  },
  voteButton: {
    marginTop: "auto",
    padding: "8px 12px",
    borderRadius: "4px",
    border: "none",
    color: "#ffffff",
    fontSize: "13px",
    cursor: "pointer",
    alignSelf: "flex-start",
  },
  noteText: {
    marginTop: "18px",
    fontSize: "12px",
    color: "#777",
  },
};

export default ElectionDetails;
