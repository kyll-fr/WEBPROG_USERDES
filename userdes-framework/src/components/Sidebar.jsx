import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNotesClick = () => {
    if (location.pathname === "/notes") {
      navigate("/");
    } else {
      navigate("/notes");
    }
  };

  return (
    <div className="bg-[#33235A] h-screen p-10 flex flex-col justify-evenly gap-6">

      <button
        onClick={handleNotesClick}
        className="bg-[#6665B3] text-white text-center w-full py-5 rounded-xl hover:bg-[#b493ff] hover:text-black transition"
      >
        NOTES
      </button>

      <button className="bg-[#6665B3] text-white w-full py-5 rounded-xl hover:bg-[#b493ff] hover:text-black transition">
        SEARCH
      </button>

      <button className="bg-[#6665B3] text-white w-full py-5 rounded-xl hover:bg-[#b493ff] hover:text-black transition">
        PROFILE
      </button>

      <button className="bg-[#6665B3] text-white w-full py-5 rounded-xl hover:bg-[#b493ff] hover:text-black transition">
        C.S
      </button>

      <button className="bg-[#6665B3] text-white w-full py-5 rounded-xl hover:bg-[#b493ff] hover:text-black transition">
        SETTINGS
      </button>

    </div>
  );
}

export default Sidebar;