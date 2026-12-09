import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "./SongsPage.css";

export default function SongsPage() {
  const navigate = useNavigate();
  type song = {
    id: number;
    title: string;
    artist: string;
    album: string;
    genre: string;
    release_date: string;
    image_url: string;
    rating: number;
  };

  const [songs, setSongs] = useState<song[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("http://localhost:3000/songs");
      const result = (await response.json()) as song[];
      setSongs(result);
    };

    fetchData();
  }, []);

  return (
    <section className="songs-page">
      <div className="songs-hits">
        <h1>Hits du moment</h1>

        {songs.slice(5, 8).map((song, index) => (
          <div
            className="hit"
            key={song.id}
            onClick={() => navigate(`/songs/${song.id}`)}
          >
            <img
              src={song.image_url}
              alt={`Pochette de ${song.title}`}
              className="hit-image"
            />

            <div className="songs-info">
              <h2>Hit n°{index + 1}</h2>
              <p>
                <strong>Titre :</strong> {song.title}
              </p>
              <p>
                <strong>Artiste :</strong> {song.artist}
              </p>
              <p>
                <strong>Album :</strong> {song.album}
              </p>
              <p>
                <strong>Style :</strong> {song.genre}
              </p>
              <p>
                <strong>Sortie :</strong> {song.release_date}
              </p>
              <p>
                <strong>Note :</strong> {song.rating}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
