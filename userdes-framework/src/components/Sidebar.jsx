import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-[#33235A] min-h-screen p-10 flex flex-col gap-10">
      <Link
        to="/notes"
        className="bg-[#6665B3] text-center py-4 rounded-xl hover:bg-[#b493ff] hover:text-black transition"
      >
        NOTES
      </Link>

      <button className="bg-[#6665B3] py-4 rounded-xl">
        SEARCH
      </button>

      <button className="bg-[#6665B3] py-4 rounded-xl">
        PROFILE
      </button>

      <button className="bg-[#6665B3] py-4 rounded-xl">
        C.S
      </button>

      <button className="bg-[#6665B3] py-4 rounded-xl">
        SETTINGS
      </button>
    </div>
  );
};

export default Sidebar;