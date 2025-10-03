import React, { useState, useEffect } from "react";
import NetflixNav from "./components/Netflixnav";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

const apiKey = '73aa4e34';

export default function App() {
  const [trending, setTrending] = useState([]);
  const [harryPotter, setHarryPotter] = useState([]);
  const [lotr, setLotr] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const fetchMovies = async (searchTerm) => {
          const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`);
          const data = await res.json();
          if (data.Response === "True") return data.Search;
          return [];
        };

        const [hp, lotrMovies, trendingMovies] = await Promise.all([
          fetchMovies("Harry Potter"),
          fetchMovies("Lord of the Rings"),
          fetchMovies("Star Wars"),
        ]);

        setHarryPotter(hp);
        setLotr(lotrMovies);
        setTrending(trendingMovies);

      } catch (err) {
        setError("Errore nel caricamento dei film");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div className="text-white text-center mt-5">Caricamento...</div>;
  if (error) return <div className="text-white text-center mt-5">{error}</div>;

  return (
    <div className="bg-black text-light">
      <NetflixNav />

      <div className="container-fluid px-4 py-4">
        <Gallery title="Harry Potter" searchTerm="Harry Potter" />
        <Gallery title="Lord of the Rings" searchTerm="Lord of the Rings" />
        <Gallery title="Star Wars" searchTerm="Star Wars" />
      </div>

      <Footer />
    </div>
  );
}