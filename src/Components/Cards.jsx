import React, { useState } from "react";
import { FaUserAstronaut } from "react-icons/fa";
import { GiPirateFlag } from "react-icons/gi";
// import { toast } from "react-toastify";

const Cards = ({
  player,
  setCoin,
  Coin,
  setSelectedPlayers,
  selectedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handlePlayer = () => {
    setIsSelected(true);
    let newCoin = Coin - player.price;

    if (newCoin >= 0) {
      setCoin(Coin - player.price);
      alert(`${player.playerName} is selected`);
      setSelectedPlayers([...selectedPlayers, player]);
      setIsSelected(true);
    } else {
      alert("Not enough coin");
    }
  };
  return (
    <div key={player.playerId} className="card bg-base-100 shadow-sm">
      <figure>
        <img src={player.playerImage} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <FaUserAstronaut /> {player.playerName}
        </h2>
        <div className="flex justify-between gap-2">
          <div className="flex gap-2">
            <GiPirateFlag /> <p>{player.playerCountry}</p>
          </div>
          <button className="btn"> {player.playerRole}</button>
        </div>

        <div className="divider"></div>

        <h2 className="font-bold">({player.playerRating})</h2>
        <div className="font-bold flex justify-between gap-10">
          <p>{player.battingStyle}</p>
          <p className="text-right">{player.bowlingStyle}</p>
        </div>

        <div className="card-actions justify-between items-center">
          <p className="font-semibold">Price = ${player.price}</p>
          <button className="btn" onClick={handlePlayer} disabled={isSelected}>
            {isSelected === true ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
