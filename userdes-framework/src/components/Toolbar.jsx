
function Toolbar({ editorRef }) {
  const formatText = (command, value = null) => {
    if (!editorRef?.current) return;

    editorRef.current.focus();
    document.execCommand(command, false, value);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 bg-[#33235A] p-5 rounded-xl">

      <button
        onClick={() => formatText("bold")}
        className="px-3 py-2 bg-[#6665B3] text-white rounded hover:bg-[#b493ff]"
        title="Bold"
      >
        <b>B</b>
      </button>

      <button
        onClick={() => formatText("italic")}
        className="px-3 py-2 bg-[#6665B3] text-white rounded hover:bg-[#b493ff]"
        title="Italic"
      >
        <i>I</i>
      </button>

      <button
        onClick={() => formatText("underline")}
        className="px-3 py-2 bg-[#6665B3] text-white rounded hover:bg-[#b493ff]"
        title="Underline"
      >
        <u>U</u>
      </button>

      <div className="w-px h-7 bg-purple-300 mx-1" />

      <button
        onClick={() => formatText("justifyLeft")}
        className="px-3 py-2 bg-[#6665B3] text-white rounded hover:bg-[#b493ff]"
        title="Align left"
      >
        ≡
      </button>

      <button
        onClick={() => formatText("justifyCenter")}
        className="px-3 py-2 bg-[#6665B3] text-white rounded hover:bg-[#b493ff]"
        title="Center"
      >
        ☰
      </button>

      <button
        onClick={() => formatText("justifyRight")}
        className="px-3 py-2 bg-[#6665B3] text-white rounded hover:bg-[#b493ff]"
        title="Align right"
      >
        ⇥
      </button>

      <div className="w-px h-7 bg-purple-300 mx-1" />

      <label className="flex items-center gap-2 text-white text-sm">
        Text
        <input
          type="color"
          onChange={(e) => formatText("foreColor", e.target.value)}
          className="w-7 h-7 cursor-pointer"
          title="Text color"
        />
      </label>

      <label className="flex items-center gap-2 text-white text-sm">
        Highlight
        <input
          type="color"
          onChange={(e) => formatText("hiliteColor", e.target.value)}
          className="w-7 h-7 cursor-pointer"
          title="Highlight color"
        />
      </label>

      <select
        onChange={(e) => formatText("fontSize", e.target.value)}
        className="px-2 py-2 rounded bg-white text-[#33235A]"
        defaultValue="3"
        title="Font size"
      >
        <option value="2">Small</option>
        <option value="3">Normal</option>
        <option value="4">Large</option>
        <option value="5">Extra large</option>
      </select>

    </div>
  );
}

export default Toolbar;