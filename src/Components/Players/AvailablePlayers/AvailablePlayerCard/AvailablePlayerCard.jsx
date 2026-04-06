import React from "react";
import { FaFlag, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const PlayerCard = ({
  player,
  selectedPlayers,
  setSelectedPlayers,
  coin,
  setCoin,
}) => {
  const isSelected = selectedPlayers.includes(player);

  const handleSelect = () => {
    const newCoin = coin - player.price;
    if (newCoin >= 0) {
      setCoin(newCoin);
    } else {
      toast.error("Not enough coin");
      return;
    }
    if (isSelected) {

      setSelectedPlayers(selectedPlayers.filter((id) => id !== player.id));
    } else {

      setSelectedPlayers([...selectedPlayers, player]);
    }
    setCoin(coin - player.price);
    toast.success(`${player.playerName} is selected`);
  };

  return (
    <div className="card bg-base-100 w-full shadow-xl rounded-2xl">
      <figure className="px-4 pt-4">
        <img
          className="rounded-2xl w-full h-80"
          src={player.playerImage}
          alt="player"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">
          <FaUser /> {player.playerName}
        </h2>

        <div className="flex justify-between border-b border-base-300 pb-3">
          <p className="flex items-center gap-2 text-lg font-semibold text-gray-500">
            <FaFlag /> {player.playerCountry}
          </p>

          <button className="px-4 py-2 border-2 border-base-300 rounded-xl font-semibold">
            {player.playerType}
          </button>
        </div>

        <div className="space-y-2 my-2">
          <div className="flex justify-between">
            <p className="font-bold">Rating</p>
            <p className="font-semibold text-gray-600">{player.rating}</p>
          </div>

          <div className="flex justify-between">
            <p className="font-bold">Batting Style</p>
            <p className="font-semibold text-gray-600">{player.battingStyle}</p>
          </div>

          <div className="flex justify-between">
            <p className="font-bold">Bowling Style</p>
            <p className="font-semibold text-gray-600">{player.bowlingStyle}</p>
          </div>

          <div className="flex justify-between">
            <p className="font-bold">Price</p>
            <p className="font-semibold text-gray-600">${player.price}</p>
          </div>

          <div className="flex justify-center mt-4">
            <button
              onClick={handleSelect}
              className="btn btn-neutral"
              disabled={isSelected}
            >
              {isSelected ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
