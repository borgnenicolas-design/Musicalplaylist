import { useEffect, useState } from "react";
import "./HomePage.css";

export default function HomePage() {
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

        {songs.map((song) => (
          <div className="song" key={song.id}>
            <img src={song.image_url} alt={song.title} />

            <div className="song-info">
              <h3>Titre : {song.title}</h3>
              <p>Artiste : {song.artist}</p>
              <p>Album : {song.album}</p>
              <p>Style : {song.genre}</p>
              <p>Sortie : {song.release_date}</p>
              <p>Note : {song.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
