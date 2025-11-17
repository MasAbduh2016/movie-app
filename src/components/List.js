import { useState, useEffect } from "react";
import { Card, Col, Container, Image, Row } from "react-bootstrap";

const List = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getMovies();
  }, []);

  const getMovies = async () => {
    try {
      const API_KEY = process.env.REACT_APP_TMDB_API_KEY || "982225ba1369ad0d31fd58e9710d0f01";
      const BASE_URL = process.env.REACT_APP_TMDB_BASE_URL || "https://api.themoviedb.org/3";
      
      console.log("Fetching movies from:", `${BASE_URL}/movie/popular?api_key=${API_KEY.substring(0, 10)}...`);
      
      const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("Movies data:", data);
      setMovies(data.results || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setError(error.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <div className="text-white text-center">Loading movies...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="text-white text-center">
          Error: {error}
          <br />
          <small>Pastikan API key TMDB valid dan koneksi internet tersedia</small>
        </div>
      </Container>
    );
  }

  return (
    <div id="list">
      <Container>
        <br />
        <h1 className="text-white">POPULAR MOVIES</h1>
        <br />
        <Row>
          {movies.map((movie) => (
            <Col md={4} className="movieWrapper" key={movie.id}>
              <Card className="movieImage">
                <Image
                  src={
                    movie.poster_path 
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://via.placeholder.com/500x750/333333/FFFFFF?text=No+Image"
                  }
                  alt={movie.title}
                  className="images"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/500x750/333333/FFFFFF?text=No+Image";
                  }}
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default List;