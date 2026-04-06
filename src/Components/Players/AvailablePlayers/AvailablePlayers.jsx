import React from "react";
import PlayerCard from "./AvailablePlayerCard/AvailablePlayerCard";


const AvailablePlayers = ({ data,selectedPlayers,setSelectedPlayers, coin,setCoin}) => {

  console.log(selectedPlayers);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {data.map((player) => (
        <PlayerCard
          key={player.id}
          player={player}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          coin={coin}
          setCoin={setCoin}
        />
      ))}
    </div>
  );
};

export default AvailablePlayers;