import { useEffect, useState } from "react";
import { useParams } from "react-router";
import "./SelectedPage.css";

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

export default function SelectedPage() {
  const { id } = useParams();
  const [song, setSong] = useState<song | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("http://localhost:3000/songs");
      const result = (await response.json()) as song[];

      const selectedSong = result.find((song) => song.id === Number(id));

      setSong(selectedSong || null);
    };

    fetchData();
  }, [id]);

  if (!song) {
    return <p>Chargement de la chanson...</p>;
  }

  return (
    <main className="selected-page">
      <h1>Chanson sélectionnée</h1>

      <div className="selected-song">
        <img src={song.image_url} alt={song.title} className="selected-image" />

        <div className="selected-info">
          <h2>{song.title}</h2>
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
    </main>
  );
}
