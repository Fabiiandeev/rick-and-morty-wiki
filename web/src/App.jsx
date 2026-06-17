import { useEffect, useState } from "react";
import "./App.css";
import CharacterCard from"./components/CharacterCard";
function App() {
  // Estado que guarda os personagens
  const [characters, setCharacters] = useState([]);

  // Executa quando a página abre
  useEffect(() => {
    async function loadCharacters() {
      const response = await fetch(
        "https://rickandmortyapi.com/api/character"
      );

      const data = await response.json();

      setCharacters(data.results);
    }

    loadCharacters();
  }, []);

  return (
    <main>
      <h1>Rick and Morty Wiki</h1>

      <p>
        Explore personagens do universo de Rick and Morty.
      </p>

      <ul>
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            name={character.name}
            image={character.image}
          
          />
          
        ))}
      </ul>
    </main>
  );
}

export default App;