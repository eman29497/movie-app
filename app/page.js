"use client";
import { useState,useEffect } from "react";

export default function MovieApp() {
  const [movieName, setMovieName] = useState("");
  const [price, setPrice] = useState("");
  const [list, setList] = useState([]);
    const loadMovies = async () => {
    const res = await fetch("/api/movies");
    const data = await res.json();
    setList(data);
  };
  useEffect(() => {
    loadMovies();
  }, []);

  const AddMovie = async () => {
    if (!movieName || !price) {
      alert("Please fill both fields!");
      return;
    }

  
    const res = await fetch("/api/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: movieName, price: price }),
    });

    const data = await res.json();
    setList(data); 
    setMovieName("");
    setPrice("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        <div style={styles.header}>
          <h1 style={styles.title}>🎬 Movie <span style={{ color: '#6366f1' }}>Tracker</span></h1>
          <p style={styles.subtitle}>Apni pasandida movies ka record yahan save karein</p>
        </div>

        
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="Movie Name..."
            style={styles.input}
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price (Rs)"
            style={styles.input}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button onClick={AddMovie} style={styles.button}>
            + Add Movie to List
          </button>
        </div>
        <div style={styles.listContainer}>
          <h2 style={styles.listTitle}>Saved Movies:</h2>
          {list.length === 0 ? (
            <div style={styles.emptyState}>Abhi tak koi movie add nahi ki gayi.</div>
          ) : (
            list.map((movie, index) => (
              <div key={index} style={styles.listItem}>
                <div>
                  <div style={styles.movieName}>{movie.name}</div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>Standard Ticket</div>
                </div>
                <div style={styles.moviePrice}>Rs. {movie.price}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}


const styles = {
  container: {
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    maxWidth: '500px',
    padding: '40px',
    borderRadius: '24px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#1e293b',
    margin: '0',
  },
  subtitle: {
    fontSize: '14px',
    color: '#64748b',
    marginTop: '8px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '14px 18px',
    borderRadius: '12px',
    border: '2px solid #e2e8f0',
    fontSize: '16px',
    outline: 'none',
    transition: 'all 0.3s ease',
    color: '#334155',
  },
  button: {
    backgroundColor: '#6366f1',
    color: 'white',
    padding: '16px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
    marginTop: '10px',
  },
  listContainer: {
    marginTop: '40px',
  },
  listTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#334155',
    marginBottom: '15px',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#f1f5f9',
    borderRadius: '16px',
    marginBottom: '12px',
    borderLeft: '5px solid #6366f1',
  },
  movieName: {
    fontWeight: '700',
    color: '#1e293b',
    fontSize: '16px',
  },
  moviePrice: {
    fontWeight: '800',
    color: '#6366f1',
    fontSize: '18px',
  },
  emptyState: {
    textAlign: 'center',
    color: '#94a3b8',
    fontStyle: 'italic',
    marginTop: '20px',
  }
};
