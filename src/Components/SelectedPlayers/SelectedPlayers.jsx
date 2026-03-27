import React from "react";
import { MdDelete } from "react-icons/md";
import { FaUserSecret } from "react-icons/fa";

const SelectedPlayers = ({
  selectedPlayers,
  setSelectedPlayers,
  setCoin,
  Coin,
}) => {
  const handleDelete = (player) => {
    console.log(selectedPlayers, "selectedPlayers");
    const filterPlayers = selectedPlayers.filter(
      (selectedPlayers) => selectedPlayers.playerName != player.playerName,
    );
    console.log(filterPlayers, "filterPlayers");
    setSelectedPlayers(filterPlayers);
    setCoin(Coin + player.price);
  };

  if (!selectedPlayers || selectedPlayers.length === 0) {
    return (
      <p className="text-center text-gray-500">No players selected yet.</p>
    );
  }
  return (
    <div>
      <div className="space-y-5">
        {selectedPlayers.map((player) => {
          return (
            <div
              key={player.playerId}
              className="flex items-center gap-6 justify-between p-10 rounded-br-2xl border"
            >
              <div className="flex items-center gap-6">
                <img className="h-15 w-auto" src={player.playerImage} alt="" />
                <div>
                  <h2 className="flex items-center gap-2 font-semibold text-xl">
                    <FaUserSecret />
                    {player.playerName}
                  </h2>
                  <p>{player.playerRole}</p>
                </div>
              </div>
              <button
                className="btn text-red-500"
                onClick={() => handleDelete(player)}
              >
                <MdDelete />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectedPlayers;
