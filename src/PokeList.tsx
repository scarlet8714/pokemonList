import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function PokeList({ setCurrentPokemon }: { setCurrentPokemon: React.Dispatch<React.SetStateAction<{ name: string; url: string; } | undefined>> }) {
  const [pokeList, setPokeList] = useState<{ name: string, url: string }[]>([]);
  useEffect(() => {
    const result = fetch("https://pokeapi.co/api/v2/pokemon?limit=25").then(
      (response) => response.json()
    );
    result.then((data) => {
      console.log(data.results);
      setPokeList(data.results);

    });
  }, []);
  return (
    <Select onValueChange={(v) => setCurrentPokemon(JSON.parse(v))}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="pokemon" />
      </SelectTrigger>
      <SelectContent>
        {pokeList.map((item) => (
          <SelectItem key={item.name} value={JSON.stringify(item)}>
            {item.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
