import { Suspense } from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Players from "./Components/Players/players";
import React from "react";

const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const playersPromise = fetchPlayer();
  return (
    <>
      <Navbar />
      <Banner />
      <Suspense
        fallback={<span className="loading loading-infinity loading-lg"></span>}
      >
        <Players playersPromise={playersPromise} />
      </Suspense>
    </>
  );
}

export default App;
