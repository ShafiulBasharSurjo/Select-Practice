import { use, useState } from "react";
import AvailablePlayers from "../AvailablePlayers/AvailablePlayer";

const Players = ({ playersPromise }) => {
  const players = use(playersPromise);
  const [selectedType, setSelectedType] = useState("available");
  console.log(selectedType, "selectedType");

  return (
    <div className="container mx-auto my-15">
      <div className=" flex justify-between gap-4 items-center mb-5">
        {selectedType === "available" ? (
          <h2 className="font-bold text-3xl">Available Players</h2>
        ) : (
          <h2 className="font-bold text-3xl">Selected Players</h2>
        )}
        <div>
          <button
            onClick={() => setSelectedType("available")}
            className={`btn ${selectedType === "available" ? "bg-[#E7FE29]" : ""} rounded-r-none rounded-l-2xl`}
          >
            Available
          </button>
          <button
            onClick={() => setSelectedType("selected")}
            className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]" : ""} rounded-l-none rounded-r-2xl`}
          >
            Selected (0)
          </button>
        </div>
      </div>

      <AvailablePlayers players={players} />
    </div>
  );
};

export default Players;
