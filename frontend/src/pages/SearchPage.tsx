import { useEffect, useState } from "react";
import "./SearchPage.css";
import { useNavigate } from "react-router";

type search = {
  id: number;
  title: string;
  artist: string;
  album: string;
  genre: string;
  release_date: string;
  image_url: string;
  rating: number;
};

export default function SearchPage() {
  const [search, setSearch] = useState<search[]>([]);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("http://localhost:3000/songs");
      const result = (await response.json()) as search[];
      setSearch(result);
    };

    fetchData();
  }, []);

  const filteredSearch = search.filter((song) =>
    `${song.title} ${song.artist}`.toLowerCase().includes(input.toLowerCase()),
  );

  const selectSong = (id: number) => {
    navigate(`/songs/${id}`);
  };

  return (
    <main className="search-page">
      <h1>Recherche</h1>

      <input
        type="text"
        placeholder="Rechercher une chanson ou un artiste..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && filteredSearch.length > 0) {
            selectSong(filteredSearch[0].id);
          }
        }}
      />

      <div className="search-results">
        {input && (
          <p
            className={
              filteredSearch.length > 0 ? "results-found" : "no-results"
            }
          >
            {filteredSearch.length > 0
              ? "Résultat trouvé !"
              : "Aucun résultat trouvé."}
          </p>
        )}

        {input.trim() !== "" &&
          filteredSearch.map((song) => (
            <div
              className="search-result"
              key={song.id}
              onClick={() => selectSong(song.id)}
            >
              <img src={song.image_url} alt={song.title} />
              <h2>{song.title}</h2>
              <p>{song.artist}</p>
              <p>{song.release_date}</p>
            </div>
          ))}
      </div>
    </main>
  );
}
