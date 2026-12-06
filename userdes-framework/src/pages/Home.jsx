
import Sidebar from "../components/Sidebar";
import SymbolCard from "../components/SymbolCard";

const Home = () => {
  return (
    <div className="min-h-screen w-full flex bg-[#33235A]">

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden">

        {/* Background Image */}
        <img
          src="/images/Final_Prototype.jpg"
          alt="Memorialis Background"
          className="absolute inset-0 w-full h-full object-cover object-[40%_center]"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#191631]/50" />

        {/* Content */}
        <div className="relative z-10 px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-12">

          <div className="max-w-5xl ml-auto text-right">

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold !text-[#EBD570] mb-6">
              Memorialis
              </h1>

            {/* Text Under Title */}
            <div className="flex flex-col items-end">

              <p className="text-white text-base md:text-lg leading-relaxed">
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
      </main>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72">
        <Sidebar />
      </aside>

    </div>
  );
};

export default Home;