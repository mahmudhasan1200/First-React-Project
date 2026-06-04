import { IoTrashOutline } from "react-icons/io5";

const SelectedPlayers = ({ player, handleRemoveSelectedPlayer }) => {
  return (
    <div>
      <div className="w-full border border-[#1313131a] flex justify-between items-center p-4 rounded-xl mb-4">
        <div className="flex justify-center items-center gap-3">
          <div className="w-18 h-18 rounded-2xl bg-gray-500">
            <img className="w-18 h-18 rounded-2xl" src={player.image} alt="" />
          </div>
          <div>
            <h1 className="font-semibold text-[#131313] text-2xl">
              {player.name}
            </h1>
            <p className="text-[16px] text-[#13131399]  ">
              {player.battingType}{" "}
            </p>
          </div>
        </div>
        <button
          onClick={() => handleRemoveSelectedPlayer(player.playerId)}
          className="btn btn-ghost"
        >
          <IoTrashOutline className="text-red-600 text-xl"></IoTrashOutline>
        </button>
      </div>
    </div>
  );
};

export default SelectedPlayers;
