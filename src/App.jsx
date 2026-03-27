import { Suspense, useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Players from "./Components/Players";
import React from "react";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

const playersPromise = fetchPlayer();

function App() {
  const [Coin, setCoin] = useState(50000);

  return (
    <>
      <Navbar Coin={Coin} />
      <Banner />
      <Suspense
        fallback={<span className="loading loading-infinity loading-lg"></span>}
      >
        <Players
          playersPromise={playersPromise}
          setCoin={setCoin}
          Coin={Coin}
        />
      </Suspense>
      {/* <ToastContainer /> */}
    </>
  );
}

export default App;
