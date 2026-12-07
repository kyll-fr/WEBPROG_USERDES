
import Sidebar from "../components/Sidebar";
import SymbolCard from "../components/SymbolCard";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#33235A]">

      {/* Mobile Navigation */}
      <nav className="lg:hidden flex items-center gap-3 overflow-x-auto p-3 bg-[#33235A]">
        <Link
          to="/notes"
          className="bg-[#6665B3] text-white px-5 py-3 rounded-xl text-sm shrink-0 hover:bg-[#b493ff] transition"
        >
          NOTES
        </Link>

        <button className="bg-[#6665B3] text-white px-5 py-3 rounded-xl text-sm shrink-0 hover:bg-[#b493ff] transition">
          SEARCH
        </button>

        <button className="bg-[#6665B3] text-white px-5 py-3 rounded-xl text-sm shrink-0 hover:bg-[#b493ff] transition">
          PROFILE
        </button>

        <button className="bg-[#6665B3] text-white px-5 py-3 rounded-xl text-sm shrink-0 hover:bg-[#b493ff] transition">
          C.S
        </button>

        <button className="bg-[#6665B3] text-white px-5 py-3 rounded-xl text-sm shrink-0 hover:bg-[#b493ff] transition">
          SETTINGS
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 min-w-0 relative overflow-hidden min-h-screen">

        {/* Background Image */}
        <img
          src="/images/Final_Prototype.jpg"
          alt="Memorialis Background"
          className="absolute inset-0 w-full h-full object-cover object-[10%_center]"
        />

        {/* Content */}
        <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-20 pt-12 sm:pt-24 lg:pt-40 pb-12">

          <div className="w-full max-w-5xl ml-auto text-center sm:text-right">

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold !text-[#EBD570] mt-12 sm:mt-8 mb-6">
              Memorialis
              </h1>

            {/* Description */}
            <div className="flex flex-col items-center sm:items-end">

              <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
                Ad Astra Per Aspera, <i>username!</i>

                <br />
                <br />

                Memorialis is an application made for remembering,
                reminding, and re-checking memories that might've
                been forgotten in the haze of living.

                <br />
                <br />

                Remember:
                <br />
                In Somnis Veritas,
                There is Truth in Dreams.
              </p>

            </div>

            {/* Symbol Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

              <SymbolCard
                symbol="★"
                title="The Favorite Symbol"
                text="All Favored Notes will appear in this Symbol."
              />

              <SymbolCard
                symbol="♦"
                title="The Pinned Symbol"
                text="All Pinned Notes will appear in this Symbol."
              />

            </div>

          </div>
        </div>
      </main>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <Sidebar />
      </aside>

    </div>
  );
};

export default Home;