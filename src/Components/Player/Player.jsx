import { FaUser, FaFlag } from "react-icons/fa";

const Player = ({ player, handleChoosenPlayer, isAlreadySelected, coins }) => {
  // Determine if the player is unaffordable
  const isTooExpensive = coins < player.biddingPrice;

  return (
    <div className="card bg-base-100 shadow-md border border-gray-200 p-4">
      {/* Image */}
      <figure>
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-48 object-cover rounded-2xl"
        />
      </figure>

      {/* Content */}
      <div className="pt-4 space-y-4">
        {/* Name */}
        <div className="flex items-center gap-3">
          <FaUser />
          <h2 className="font-bold text-xl">{player.name}</h2>
        </div>

        {/* Country + Role */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-gray-500">
            <FaFlag />
            <span>{player.country}</span>
          </div>

          <span className="badge badge-neutral badge-outline px-4 py-3">
            {player.role}
          </span>
        </div>

        <div className="divider my-0"></div>

        {/* Rating */}
        <div>
          <h3 className="font-bold text-lg mb-2">Rating</h3>

          <div className="flex justify-between text-gray-600 font-medium">
            <span>{player.battingType}</span>
            <span>{player.bowlingType}</span>
          </div>
        </div>

        {/* Price + Button */}
        <div className="flex justify-between items-center">
          <p className="font-bold">
            Price: ${player.biddingPrice.toLocaleString()}
          </p>

          <button
            disabled={isAlreadySelected || isTooExpensive}
            onClick={() => {
              handleChoosenPlayer(player);
            }}
            className={`btn btn-sm ${isAlreadySelected ? "btn-disabled" : "btn-outline"}`}
          >
            {isAlreadySelected
              ? "Selected"
              : isTooExpensive
                ? "Insufficient Coins"
                : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;
