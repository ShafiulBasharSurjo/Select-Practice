import Cards from "./Cards";
import { FaUserAstronaut } from "react-icons/fa";
import { GiPirateFlag } from "react-icons/gi";

const AvailablePlayers = ({
  players,
  setCoin,
  Coin,
  setSelectedPlayers,
  selectedPlayers,
}) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {players.map((player) => {
          return (
            <Cards
              key={player.playerId}
              player={player}
              setCoin={setCoin}
              Coin={Coin}
              selectedPlayers={selectedPlayers}
              setSelectedPlayers={setSelectedPlayers}
            />
          );
        })}
      </div>
    </div>
  );
};

export default AvailablePlayers;
