import { useEffect, useState } from "react";
import "./SongsPage.css";

export default function SongsPage() {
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
      <div className="song-title">
        <h1>Musical Playlist Solo</h1>
        <p>Personnaliser votre Playlist</p>
      </div>

      <div className="songs-hits">
        <h2>Hits du moment</h2>

        {songs.slice(5, 8).map((song, index) => (
          <div className="hit" key={song.id}>
            <img
              src={song.image_url}
              alt={`Pochette de ${song.title}`}
              className="hit-image"
            />

            <div className="songs-info">
              <h3>Hit n°{index + 1}</h3>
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
