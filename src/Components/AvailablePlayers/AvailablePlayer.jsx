import React from "react";
import { FaUserAstronaut } from "react-icons/fa";
import { GiPirateFlag } from "react-icons/gi";

const AvailablePlayers = ({ players }) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {players.map((player) => {
          return (
            <div
              key={player.playerRating}
              className="card bg-base-100 shadow-sm"
            >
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
                  <button className="btn">Choose Player</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvailablePlayers;
