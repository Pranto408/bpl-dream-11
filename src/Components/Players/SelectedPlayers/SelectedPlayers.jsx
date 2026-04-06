
import React from "react";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { toast } from "react-toastify";

const SelectedPlayers = ({ selectedPlayers, setSelectedPlayers,coin,setCoin }) => {


    const handelDelete = (player) => {
        const filteredPlayers = selectedPlayers.filter(p => p.playerName !== player.playerName)
        setSelectedPlayers(filteredPlayers)
        setCoin(coin + player.price)
        toast.error(`${player.playerName} is deleted`);
  };
  return (
    <div>
      {selectedPlayers.length === 0 ? (
        <div className="py-40 flex justify-center items-center bg-base-200 rounded-2xl border-2 border-gray-300 shadow">
          <h2 className="text-4xl font-bold text-gray-500">
            No Player Selected
          </h2>
        </div>
      ) : (
        selectedPlayers.map((player) => (
          <div
            key={player.id}
            className="flex justify-between items-center p-5 rounded-2xl border-2 border-gray-500 shadow-lg mb-4"
          >
            <div className="flex gap-2">
              <div>
                <img
                  className="h-25 w-30 rounded-2xl"
                  src={player.playerImage}
                  alt={player.playerName}
                />
              </div>
              <div>
                <h4 className="text-3xl font-semibold">{player.playerName}</h4>
                <p className="font-medium text-lg text-gray-500">
                  {player.playerType}
                </p>
              </div>
            </div>
            <button onClick={()=>handelDelete(player)} className="p-2 btn   rounded-full ">
              <RiDeleteBin5Fill className="text-red-500 text-2xl cursor-pointer" />
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default SelectedPlayers;