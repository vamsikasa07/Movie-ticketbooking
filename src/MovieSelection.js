import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function MovieSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const userEmail = location.state?.userEmail;
  const [movies, setMovies] = useState([]);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:8088/api/movies");
      setMovies(res.data);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const selectMovie = (movie) => {
    navigate("/seats", { state: { selectedMovie: movie, userEmail } });
  };

  const goToProfile = () => {
    navigate("/profile", { state: { userEmail } });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa, #e1bee7)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "1000px",
          marginBottom: "30px",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "600",
            color: "#333",
            textAlign: "left",
          }}
        >
          🎬 Select a Movie
        </h2>
        <button
          onClick={goToProfile}
          style={{
            backgroundColor: "#4a90e2",
            color: "white",
            padding: "10px 20px",
            fontSize: "16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
        >
          👤 My Profile
        </button>
      </div>

      {movies.length === 0 ? (
        <p style={{ fontSize: "18px", color: "#555" }}>Loading movies...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            width: "100%",
            maxWidth: "1000px",
          }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                padding: "20px",
                textAlign: "center",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                cursor: "pointer",
              }}
              onClick={() => selectMovie(movie)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
              }}
            >
              {/* Optional movie poster (if available in API) */}
              {movie.posterUrl && (
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "15px",
                  }}
                />
              )}
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#333" }}>
                {movie.title}
              </h3>
              <p style={{ color: "#777", marginTop: "5px" }}>{movie.genre}</p>
              <button
                style={{
                  marginTop: "15px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  padding: "10px 15px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  transition: "background-color 0.3s ease",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  selectMovie(movie);
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3E8E41")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
              >
                🎟 Book Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieSelection;
