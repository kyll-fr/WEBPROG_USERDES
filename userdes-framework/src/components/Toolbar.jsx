function Toolbar({ editorRef }) {
  const formatText = (command, value = null) => {
    if (!editorRef?.current) return;

    editorRef.current.focus();
    document.execCommand(command, false, value);
  };

  const buttonStyle =
    "min-w-10 px-3 py-2 text-sm sm:text-base bg-[#6665B3] text-white rounded-lg hover:bg-[#b493ff] hover:text-black transition";

  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-[#33235A] p-3 sm:p-5 rounded-xl">

      {/* Bold */}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => formatText("bold")}
        className={buttonStyle}
        title="Bold"
      >
        <b>B</b>
      </button>

      {/* Italic */}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => formatText("italic")}
        className={buttonStyle}
        title="Italic"
      >
        <i>I</i>
      </button>

      {/* Underline */}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => formatText("underline")}
        className={buttonStyle}
        title="Underline"
      >
        <u>U</u>
      </button>

      {/* Alignment */}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => formatText("justifyLeft")}
        className={buttonStyle}
        title="Align left"
      >
        ≡
      </button>

      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => formatText("justifyCenter")}
        className={buttonStyle}
        title="Center"
      >
        ☰
      </button>

      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => formatText("justifyRight")}
        className={buttonStyle}
        title="Align right"
      >
        ⇥
      </button>

      {/* Text Color */}
      <label className="flex items-center gap-2 text-white text-xs sm:text-sm bg-[#6665B3] px-3 py-2 rounded-lg">
        Text
        <input
          type="color"
          onChange={(e) => formatText("foreColor", e.target.value)}
          className="w-6 h-6 cursor-pointer"
          title="Text color"
        />
      </label>

      {/* Highlight Color */}
      <label className="flex items-center gap-2 text-white text-xs sm:text-sm bg-[#6665B3] px-3 py-2 rounded-lg">
        Highlight
        <input
          type="color"
          onChange={(e) => formatText("hiliteColor", e.target.value)}
          className="w-6 h-6 cursor-pointer"
          title="Highlight color"
        />
      </label>

      {/* Font Size */}
      <select
        onChange={(e) => formatText("fontSize", e.target.value)}
        className="max-w-full px-3 py-2 text-sm sm:text-base rounded-lg bg-white text-[#33235A] outline-none"
        defaultValue="3"
        title="Font size"
      >
        <option value="2">Small</option>
        <option value="3">Normal</option>
        <option value="4">Large</option>
        <option value="5">Extra Large</option>
      </select>

    </div>
  );
}

export default Toolbar;