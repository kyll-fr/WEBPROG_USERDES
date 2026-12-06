const SymbolCard = ({ symbol, title, text }) => {
  return (
    <div className="bg-[#2B234E] rounded-2xl p-8 text-center shadow-lg">
      <div className="text-5xl text-[#EBD570] mb-4">
        {symbol}
      </div>

      <h3 className="text-xl font-bold mb-2">
        {title}
      </h3>

      <p>{text}</p>
    </div>
  );
};

export default SymbolCard;