import React, { useState, useEffect } from "react";
import axios from "axios";

function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [duration, setDuration] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:8088/api/movies");
      setMovies(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:8088/api/movies/${editId}`, {
          title,
          genre,
          duration,
        });
        setEditId(null);
      } else {
        await axios.post("http://localhost:8088/api/movies", {
          title,
          genre,
          duration,
        });
      }
      setTitle("");
      setGenre("");
      setDuration("");
      fetchMovies();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8088/api/movies/${id}`);
      fetchMovies();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (movie) => {
    setEditId(movie.id);
    setTitle(movie.title);
    setGenre(movie.genre);
    setDuration(movie.duration);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🎬 Admin Dashboard</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.addButton}>
            {editId ? "Update Movie" : "Add Movie"}
          </button>
        </form>
      </div>

      <div style={styles.tableContainer}>
        <h3 style={styles.subtitle}>🎥 Movies List</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Genre</th>
              <th style={styles.th}>Duration</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie, idx) => (
              <tr
                key={movie.id}
                style={{
                  ...styles.tableRow,
                  backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "#fff",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#e0f0ff")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = idx % 2 === 0 ? "#f9f9f9" : "#fff")
                }
              >
                <td style={styles.td}>{movie.id}</td>
                <td style={styles.td}>{movie.title}</td>
                <td style={styles.td}>{movie.genre}</td>
                <td style={styles.td}>{movie.duration}</td>
                <td style={{ ...styles.td, display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => handleEdit(movie)}
                    style={styles.editButton}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(movie.id)}
                    style={styles.deleteButton}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    fontFamily: "'Poppins', sans-serif",
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
    maxWidth: "600px",
    width: "100%",
    marginBottom: "30px",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  },
  addButton: {
    background: "#2575fc",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
    marginTop: "10px",
  },
  tableContainer: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
    maxWidth: "900px",
    width: "100%",
    overflowX: "auto",
  },
  subtitle: {
    marginBottom: "15px",
    color: "#333",
    textAlign: "center",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "600px",
  },
  th: {
    textAlign: "left",
    padding: "12px 15px",
    background: "#2575fc",
    color: "#fff",
  },
  td: {
    padding: "12px 15px",
    borderBottom: "1px solid #ddd",
  },
  tableRow: {
    transition: "background 0.3s",
  },
  editButton: {
    background: "#4caf50",
    color: "#fff",
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteButton: {
    background: "#f44336",
    color: "#fff",
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default AdminDashboard;
