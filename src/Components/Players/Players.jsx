import React, { use, useState } from "react";
import AvailablePlayers from "./AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers/SelectedPlayers";

const Players = ({ playerPromise, coin, setCoin }) => {
  const data = use(playerPromise);
  const [buttonState, setButtonState] = useState("available");
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  return (
    <div className="my-20">
      <div className="flex flex-col justify-between gap-4 mb-8  sm:flex-row items-center">
        {buttonState === "available" ? (
          <h2 className="text-3xl font-bold">
            Available Players({data.length - selectedPlayers.length})
          </h2>
        ) : (
          <h2 className="text-3xl font-bold">
            Selected Player ({selectedPlayers.length}/{data.length})
          </h2>
        )}
        <div>
          <button
            onClick={() => setButtonState("available")}
            className={`btn ${buttonState === "available" ? "btn-warning" : ""} rounded-r-none rounded-l-xl px-6`}
          >
            Available
          </button>
          <button
            onClick={() => setButtonState("selected")}
            className={`btn ${buttonState === "selected" ? "btn-warning" : ""} rounded-l-none rounded-r-xl`}
          >
            Selected ({selectedPlayers.length})
          </button>
        </div>
      </div>
      {buttonState === "available" ? (
        <AvailablePlayers
          data={data}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          coin={coin}
          setCoin={setCoin}
        />
      ) : (
        <SelectedPlayers
          data={data}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          coin={coin}
          setCoin={setCoin}
        />
      )}
    </div>
  );
};

export default Players;
