import React, { useEffect, useRef, useState } from "react";
import PokeList from "./PokeList";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"



export default function MyComponent() {
  const [ipAddr, setIpAddr] = React.useState("");
  const [currentPokemon, setCurrentPokemon] = React.useState<{ name: string, url: string } | undefined>(undefined);
  const [curPokeInfo, setCurPokeInfo] = useState<any>();
  const audioRef = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    console.log("Current Pokemon: ", currentPokemon);

    if (currentPokemon !== undefined) {
      const result = fetch(currentPokemon.url).then(
        (response) => response.json()
      );
      result.then((data) => {
        console.log(data)
        setCurPokeInfo(data);
      });
    }
  }, [currentPokemon])

  useEffect(() => {
    audioRef.current?.load();
  }, [curPokeInfo])

  useEffect(() => {
    const result = fetch("https://ipdetectionserver.onrender.com/getip").then(
      (response) => response.text()
    );
    result.then((data) => {
      setIpAddr(data);
      console.log(ipAddr);
    });
  }, []);

  return (
    <>
      <div className="flex justify-center">
        <div>
          <div>
            <h2>Welcome !! Your IP Address is: </h2>
            <h1>{ipAddr}</h1>
          </div>
          <br />
          <PokeList setCurrentPokemon={setCurrentPokemon} />
          <br />
          <Card>
            <CardHeader>
              <CardTitle>{curPokeInfo?.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <img src={curPokeInfo?.sprites.front_default} alt="" />
            </CardContent>
            <CardFooter>
              <audio controls ref={audioRef} src={curPokeInfo?.cries.latest}>
              </audio>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
