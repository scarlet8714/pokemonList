import { useEffect, useRef, useState } from "react";

export default function PokeList({ setCurrentPokemon }) {
  const [pokeList, setPokeList] = useState([]);
  useEffect(() => {
    const result = fetch("https://pokeapi.co/api/v2/pokemon?limit=10000").then(
      (response) => response.json()
    );
    result.then((data) => {
      setPokeList(data.results);
    });
  }, []);
  return <></>;
}
