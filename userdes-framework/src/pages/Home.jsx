import Sidebar from "../components/Sidebar";
import SymbolCard from "../components/SymbolCard";

const Home = () => {
  return (
    <div className="flex">
      <div className="flex-1 min-h-screen bg-[url('/images/Final_Prototype.jpg')] bg-no-repeat bg-top bg-contain">

        <div className="pt-52 px-20 text-right">

          <h1 className="text-7xl text-[#EBD570] font-bold mb-6">
            Memorialis
          </h1>

          <p className="text-white">
            Ad Astra Per Aspera, <i>username!</i>
            <br />
            Memorialis is an application made for remembering,
            reminding, and re-checking memories that might've
            been forgotten in the haze of living.
            <br />
            <br />
            Remember: In Somnis Veritas,
            There is Truth in Dreams.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">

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

      <div className="w-64">
        <Sidebar />
      </div>
    </div>
  );
};

export default Home;