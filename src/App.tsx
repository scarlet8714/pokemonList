import React from "react";
import PokeList from "./PokeList";

export default function MyComponent() {
  const [ipAddr, setIpAddr] = React.useState("");
  const [currentPokemon, setCurrentPokemon] = React.useState("");

  // useEffect(() => {
  //   const result = fetch("https://ipdetectionserver.onrender.com/getip").then(
  //     (response) => response.text()
  //   );
  //   result.then((data) => {
  //     setIpAddr(data);
  //     console.log(ipAddr);
  //   });
  // }, []);

  return (
    <>
      <div style={{ justifyContent: "center", display: "flex" }}>
        <div>
          <h1>Welcome !! Your IP Address is: {ipAddr}</h1>
        </div>
        <PokeList setCurrentPokemon={setCurrentPokemon} />
      </div>
    </>
  );
}
