const SymbolCard = ({ symbol, title, text }) => {
  return (
    <div className="bg-[#2F255C]/90 rounded-3xl p-8 text-center shadow-xl">
      <div className="text-6xl text-[#EBD570] mb-4">
        {symbol}
      </div>

      <h3 className="text-white font-bold text-xl mb-2">
        {title}
      </h3>

      <p className="text-gray-200">
        {text}
      </p>
    </div>
  );
};

export default SymbolCard;