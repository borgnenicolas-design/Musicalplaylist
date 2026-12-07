import { Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage.tsx";
import "./App.css";
import SongsPage from "./Pages/SongsPage.tsx";
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import "./reset.css";
import "./Pages/SongsPage.css";
import "./Pages/HomePage.css";
import SearchPage from "./Pages/SearchPage.tsx";
import SelectedPage from "./Pages/SelectedPage.tsx";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/songs" element={<SongsPage />} />
        <Route path="/songs/:id" element={<SelectedPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
