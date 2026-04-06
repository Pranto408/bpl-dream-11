import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import Navber from "./Components/Navber/Navber";
import Players from "./Components/Players/Players";
import Footer from "./Components/Footer/Footer";

const playerPromise = fetch("/players.json").then((res) => res.json());

function App() {
  const [coin,setCoin]=useState(1000000)
  return (
    <>
      <div className="w-10/12 mx-auto">
        <Navber coin={coin} />
        <Banner />

        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <Players
            playerPromise={playerPromise}
            coin={coin}
            setCoin={setCoin}
          />
        </Suspense>
      </div>
      <Footer />
    </>
  );
}

export default App;
