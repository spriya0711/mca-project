// Results.jsx
import React, { useState } from "react";

const Results = () => {
  // Dummy data for past elections
  const [electionResults] = useState([
    {
      id: 1,
      title: "Student Council Election 2024",
      date: "2024-03-15",
      status: "Completed",
      totalVotes: 320,
      winner: {
        name: "Neha Sharma",
        party: "Progress Team",
        votes: 140,
        percentage: 43.75,
      },
      topCandidates: [
        { name: "Neha Sharma", votes: 140 },
        { name: "Amit Kumar", votes: 110 },
        { name: "Rahul Verma", votes: 70 },
      ],
    },
    {
      id: 2,
      title: "Class Representative Election - MCA 4th Sem",
      date: "2024-11-01",
      status: "Completed",
      totalVotes: 58,
      winner: {
        name: "Priya Singh",
        party: "Future Leaders",
        votes: 26,
        percentage: 44.82,
      },
      topCandidates: [
        { name: "Priya Singh", votes: 26 },
        { name: "Rohit Sharma", votes: 20 },
        { name: "Anjali Gupta", votes: 12 },
      ],
    },
    {
      id: 3,
      title: "Department Representative Election 2025",
      date: "2025-02-10",
      status: "Result Pending", // recently held, due result
      totalVotes: 0,
      winner: null,
      topCandidates: [],
    },
  ]);

  // Helper to color status badges
  const getStatusStyle = (status) => {
    if (status === "Completed") {
      return { backgroundColor: "#2e7d32" }; // green
    }
    if (status === "Result Pending") {
      return { backgroundColor: "#f9a825" }; // amber
    }
    return { backgroundColor: "#616161" };
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <h2 style={styles.title}>Election Results</h2>
        <p style={styles.subtitle}>
          This page displays the results of previously conducted elections and
          also shows the status of recently held elections whose results are yet
          to be declared.
        </p>

        {/* Legend */}
        <div style={styles.legendRow}>
          <span style={styles.legendItem}>
            <span
              style={{ ...styles.legendDot, backgroundColor: "#2e7d32" }}
            ></span>
            Completed
          </span>
          <span style={styles.legendItem}>
            <span
              style={{ ...styles.legendDot, backgroundColor: "#f9a825" }}
            ></span>
            Result Pending
          </span>
        </div>

        {/* Results list */}
        <div style={styles.resultsList}>
          {electionResults.map((election) => (
            <div key={election.id} style={styles.resultCard}>
              {/* Header row */}
              <div style={styles.resultHeader}>
                <div>
                  <h3 style={styles.electionTitle}>{election.title}</h3>
                  <p style={styles.electionDate}>
                    Held on: <strong>{election.date}</strong>
                  </p>
                </div>
                <div style={styles.statusBox}>
                  <span style={styles.statusLabel}>Status</span>
                  <span
                    style={{
                      ...styles.statusValue,
                      ...getStatusStyle(election.status),
                    }}
                  >
                    {election.status}
                  </span>
                </div>
              </div>

              {/* Body */}
              {election.status === "Completed" ? (
                <>
                  {/* Winner section */}
                  <div style={styles.winnerBox}>
                    <p style={styles.winnerLabel}>Winning Candidate</p>
                    <p style={styles.winnerName}>
                      {election.winner.name}{" "}
                      <span style={styles.winnerParty}>
                        ({election.winner.party})
                      </span>
                    </p>
                    <p style={styles.winnerVotes}>
                      Votes secured:{" "}
                      <strong>{election.winner.votes}</strong> (
                      {election.winner.percentage}% of total votes)
                    </p>
                    <p style={styles.totalVotesText}>
                      Total votes cast in this election:{" "}
                      <strong>{election.totalVotes}</strong>
                    </p>
                  </div>

                  {/* Top candidates list */}
                  <div style={styles.candidateList}>
                    <p style={styles.candidateListTitle}>Top Candidates</p>
                    <ul style={styles.candidateUl}>
                      {election.topCandidates.map((candidate, index) => (
                        <li key={index} style={styles.candidateLi}>
                          <span>{candidate.name}</span>
                          <span>{candidate.votes} votes</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                // Result Pending UI
                <div style={styles.pendingBox}>
                  <p style={styles.pendingText}>
                    The voting for this election has been completed. The result
                    is currently <strong>under processing</strong> and will be
                    declared soon.
                  </p>
                  <p style={styles.pendingNote}>
                    Note: In a fully implemented system, once the vote counting
                    is completed, the winning candidate and detailed statistics
                    will be shown here automatically.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p style={styles.bottomNote}>
          This is a demo results screen for the{" "}
          <strong>Online Voting System</strong> MCA project. The above data is
          dummy and is used only to demonstrate how past and pending election
          results can be displayed in the application.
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
    maxWidth: "950px",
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
  legendRow: {
    marginTop: "16px",
    marginBottom: "10px",
    display: "flex",
    gap: "16px",
    fontSize: "12px",
    color: "#555",
    flexWrap: "wrap",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  legendDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    display: "inline-block",
  },
  resultsList: {
    marginTop: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  resultCard: {
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    padding: "16px",
    backgroundColor: "#fafafa",
  },
  resultHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "flex-start",
    flexWrap: "wrap",
    marginBottom: "8px",
  },
  electionTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#1a237e",
  },
  electionDate: {
    margin: "4px 0 0 0",
    fontSize: "13px",
    color: "#666",
  },
  statusBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "4px",
  },
  statusLabel: {
    fontSize: "11px",
    color: "#999",
  },
  statusValue: {
    fontSize: "12px",
    color: "#ffffff",
    padding: "4px 10px",
    borderRadius: "20px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  winnerBox: {
    marginTop: "8px",
    padding: "10px 12px",
    borderRadius: "6px",
    backgroundColor: "#e8f5e9",
  },
  winnerLabel: {
    margin: 0,
    fontSize: "12px",
    textTransform: "uppercase",
    color: "#2e7d32",
  },
  winnerName: {
    margin: "4px 0 0 0",
    fontSize: "15px",
    fontWeight: "bold",
  },
  winnerParty: {
    fontSize: "13px",
    color: "#555",
    fontWeight: "normal",
  },
  winnerVotes: {
    margin: "4px 0 0 0",
    fontSize: "13px",
    color: "#333",
  },
  totalVotesText: {
    margin: "4px 0 0 0",
    fontSize: "12px",
    color: "#555",
  },
  candidateList: {
    marginTop: "10px",
  },
  candidateListTitle: {
    margin: 0,
    fontSize: "13px",
    fontWeight: "bold",
    color: "#333",
  },
  candidateUl: {
    listStyle: "none",
    padding: 0,
    marginTop: "6px",
    fontSize: "13px",
  },
  candidateLi: {
    display: "flex",
    justifyContent: "space-between",
    padding: "4px 0",
    borderBottom: "1px dashed #ddd",
  },
  pendingBox: {
    marginTop: "8px",
    padding: "10px 12px",
    borderRadius: "6px",
    backgroundColor: "#fff8e1",
  },
  pendingText: {
    margin: 0,
    fontSize: "13px",
    color: "#555",
  },
  pendingNote: {
    marginTop: "6px",
    fontSize: "12px",
    color: "#777",
  },
  bottomNote: {
    marginTop: "18px",
    fontSize: "12px",
    color: "#777",
    textAlign: "left",
  },
};

export default Results;
