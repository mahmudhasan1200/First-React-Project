import "./App.css";
import navLogo from "./assets/logo.png";
import bannerImg from "./assets/banner-main.png";
import bannerBgImg from "./assets/bg-shadow.png";
import footerImg from "./assets/logo-footer.png";
import { useEffect, useState } from "react";
import Player from "./Components/Player/Player";
import SelectedPlayers from "./Components/Player/SelectedPlayers";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [playersData, setPlayersData] = useState([]);
  useEffect(() => {
    fetch("/player-deatails.json")
      .then((res) => res.json())
      .then((data) => setPlayersData(data))
      .catch((error) => console.error("Failed to load the data", error));
  }, []);

  // Handle ToggleBetween the Available and Selected Players
  const [activeAndSelectedPlayer, setActiveAndSelectedPlayer] =
    useState("available");

  // Handle Claim coin
  const handleClaimCredit = () => {
    setCoins(coins + 500000);
  };

  // Handle Coin Biding
  const [coins, setCoins] = useState(0);

  // handle selected Player
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const handleChoosenPlayer = (player) => {
    // Check if player is already in the team
    if (selectedPlayers.some((p) => p.playerId === player.playerId)) {
      toast.warn("Player already selected!");
      return;
    }

    // Check for team limit (Max 6)
    if (selectedPlayers.length >= 6) {
      toast.error("You can only select up to 6 players!");
      return;
    }

    // Check for sufficient coins
    if (coins < player.biddingPrice) {
      toast.error("Not enough coins in your account");
      return;
    }

    setSelectedPlayers([...selectedPlayers, player]);
    setCoins(coins - player.biddingPrice);
    toast.success(`${player.name} added to your team!`);
  };

  // Handle remove selected players from the list
  const handleRemoveSelectedPlayer = (playerId) => {
    const playerToRemove = selectedPlayers.find((p) => p.playerId === playerId);
    if (playerToRemove) {
      setCoins(coins + playerToRemove.biddingPrice);
    }

    const updateSelectedPlayers = selectedPlayers.filter(
      (player) => player.playerId !== playerId,
    );
    setSelectedPlayers(updateSelectedPlayers);
  };

  return (
    <>
      <header className="font-sora mx-auto container">
        {/* Navbar Part  */}
        <div className="navbar bg-base-100  mt-6 mb-4">
          <div className="flex-1 ">
            <img className="w-17.5 h-17.5" src={navLogo} alt="logo" />
          </div>
          <div className="flex gap-12 font-semibold text-[16px] text-[#131313b3] items-center">
            <button className="btn btn-ghost text-[16px]">Home</button>
            <button className="btn btn-ghost text-[16px]">Fixture </button>
            <button className="btn btn-ghost text-[16px]">Teams </button>
            <button className="btn btn-ghost text-[16px]">Schedules</button>
            <p className="w-auto p-3 flex-col h-13 border border-[#1313131a] text-black rounded-xl flex justify-center items-center">
              {coins.toLocaleString()} Coin 🪙
            </p>
          </div>
        </div>

        {/* Banner Part  */}
        <div
          style={{ backgroundImage: `url(${bannerBgImg})` }}
          className="bg-[#131313] rounded-3xl flex flex-col justify-center items-center "
        >
          <div className="pt-16 mb-4">
            <img src={bannerImg} alt="" />
          </div>
          <h1 className="font-bold text-[40px] text-white">
            Assemble Your Ultimate Dream 6 Cricket Team
          </h1>
          <p className="font-medium text-2xl text-[#ffffffb3] mt-4 mb-6 ">
            Beyond Boundaries Beyond Limits
          </p>
          <div className="w-50 h-16 border border-[#e7fe29] rounded-2xl inline-flex justify-center items-center mb-16">
            <button
              onClick={handleClaimCredit}
              className="w-46 h-12 bg-[#e7fe29] text-black font-bold rounded-xl transition-all duration-300 hover:bg-transparent hover:text-[#e7fe29] cursor-pointer "
            >
              Claim Free Credit
            </button>
          </div>
        </div>
      </header>

      <main className="font-sora mx-auto container mt-10 ">
        {/* Toggle BTN function  */}
        <div className="flex justify-between mb-8">
          <h2 className="text-[#131313] font-bold text-3xl ">
            {activeAndSelectedPlayer === "available"
              ? "Available Players"
              : `Selected Players ${selectedPlayers.length}`}
          </h2>
          <div className="inline-flex items-center border border-gray-100 rounded-xl  bg-white">
            {/* Left Button */}
            <button
              onClick={() => setActiveAndSelectedPlayer("available")}
              className={`w-32 h-10 text-sm font-bold cursor-pointer rounded-lg transition-colors duration-200  ${
                activeAndSelectedPlayer === "available"
                  ? "bg-[#e7fe29] text-black shadow-sm"
                  : "bg-transparent text-gray-500 hover:text-black"
              }`}
            >
              Available
            </button>

            {/* Right Button */}
            <button
              onClick={() => setActiveAndSelectedPlayer("selected")}
              className={`w-32 h-10 text-sm cursor-pointer rounded-lg transition-colors duration-200 ${
                activeAndSelectedPlayer === "selected"
                  ? "bg-[#e7fe29] text-black shadow-sm"
                  : "bg-transparent text-gray-500 hover:text-black"
              }`}
            >
              Selected ({selectedPlayers.length}/6)
            </button>
          </div>
        </div>

        {/* Available Players Section */}
        {activeAndSelectedPlayer === "available" && (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playersData.map((player) => (
              <Player
                player={player}
                key={player.playerId}
                handleChoosenPlayer={handleChoosenPlayer}
                coins={coins}
                isAlreadySelected={selectedPlayers.some(
                  (p) => p.playerId === player.playerId,
                )}
              ></Player>
            ))}
          </section>
        )}

        {/* Selected players  */}
        {activeAndSelectedPlayer === "selected" && (
          <section className="">
            <div>
              {selectedPlayers.map((player) => (
                <SelectedPlayers
                  player={player}
                  key={player.playerId}
                  handleRemoveSelectedPlayer={handleRemoveSelectedPlayer}
                />
              ))}
            </div>
            <div className="w-50 h-16 border border-[#e7fe29] rounded-2xl inline-flex justify-center items-center mb-16">
              <button
                onClick={() => setActiveAndSelectedPlayer("available")}
                className="w-46 h-12 bg-[#e7fe29] text-black font-bold rounded-xl transition-all duration-300 hover:bg-transparent hover:text-[#e7fe29] cursor-pointer "
              >
                Add More Player
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="relative mt-64 bg-[#020B2D] text-white ">
        {/* subscibe area  */}
        <div className=" border-2 border-white rounded-3xl p-4 absolute left-1/2 -translate-x-1/2 -top-32 w-11/12 max-w-5xl">
          <div
            style={{ backgroundImage: `url(${bannerBgImg})` }}
            className="bg-white bg-cover bg-no-repeat w-full flex flex-col justify-center items-center rounded-3xl"
          >
            <h1 className="font-bold text-[32px] text-[#131313] mt-16 ">
              Subscibe to our Newsletter
            </h1>
            <p className="font-medium text-[#131313b3] text-xl my-4">
              Get the Latest upadates and news right in your inbox
            </p>

            <div className="w-full max-w-2xl mx-auto flex flex-col md:flex-row justify-center gap-3 mb-18">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-14 p-4 md:w-96 text-black border border-[#13131326] rounded-xl"
              />

              <button
                className="w-full h-14 md:w-40 btn border-0 text-black font-bold rounded-xl transition-all duration-300 hover:bg-transparent hover:text-[#e7fe29] cursor-pointer"
                style={{
                  background: "linear-gradient(to right, #F8D56B, #FFB1C9)",
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="max-w-7xl mx-auto px-6 pt-52 pb-8">
          {/* Logo */}
          <div className="flex justify-center mb-14 mt-14">
            <img src={footerImg} alt="Cricket Logo" className="w-28" />
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* About */}
            <div>
              <h3 className="font-bold text-lg mb-4">About Us</h3>

              <p className="text-gray-400 leading-relaxed">
                We are a passionate team dedicated to providing the best
                services to our customers.
              </p>
            </div>

            {/* Quick Links */}
            <div className="mx-auto">
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>

              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/">Services</a>
                </li>
                <li>
                  <a href="/">About</a>
                </li>
                <li>
                  <a href="/">Contact</a>
                </li>
              </ul>
            </div>

            {/* Subscribe */}
            <div className="flex w-full max-w-md mx-auto items-stretch">
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered rounded-r-none w-full text-black focus:outline-none border-r-0"
              />

              <button
                className="btn rounded-l-none border-0 text-black font-semibold shrink-0"
                style={{
                  background: "linear-gradient(to right, #F8D56B, #FFB1C9)",
                }}
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Bottom Line */}
          <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-500">
            ©2026 Your Company All Rights Reserved.
          </div>
        </div>
      </footer>
      <ToastContainer />
    </>
  );
}

export default App;
