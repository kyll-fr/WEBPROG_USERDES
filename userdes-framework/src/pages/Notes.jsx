import { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import Toolbar from "../components/Toolbar";

function Notes() {
  const [pages, setPages] = useState(() => {
    try {
      const savedPages = localStorage.getItem("memorialis-pages");

      return savedPages
        ? JSON.parse(savedPages).map((page) => ({
            title: page.title || "Untitled",
            content: page.content || "",
          }))
        : [
            { title: "My Notes", content: "" },
            { title: "Untitled", content: "" },
          ];
    } catch {
      return [
        { title: "My Notes", content: "" },
        { title: "Untitled", content: "" },
      ];
    }
  });

  const [currentPage, setCurrentPage] = useState(0);
  const editorRef = useRef(null);

  // Automatically save notes
  useEffect(() => {
    localStorage.setItem("memorialis-pages", JSON.stringify(pages));
  }, [pages]);

  // Load selected page
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = pages[currentPage]?.content || "";
    }
  }, [currentPage]);

  // Save writing changes
  const handleEditorInput = () => {
    if (!editorRef.current) return;

    const updatedPages = [...pages];

    updatedPages[currentPage] = {
      ...updatedPages[currentPage],
      content: editorRef.current.innerHTML,
    };

    setPages(updatedPages);
  };

  // Update title
  const updateTitle = (value) => {
    const updatedPages = [...pages];

    updatedPages[currentPage] = {
      ...updatedPages[currentPage],
      title: value,
    };

    setPages(updatedPages);
  };

  // Add new page
  const addPage = () => {
    const newPage = {
      title: "Untitled",
      content: "",
    };

    setPages((previousPages) => [...previousPages, newPage]);
    setCurrentPage(pages.length);
  };

  return (
    <div className="min-h-screen flex bg-[#33235A]">

      {/* Main Notes Section */}
      <main className="flex-1 min-w-0 w-full p-3 sm:p-5 md:p-8">

        {/* White Notebook Container */}
        <div className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-xl p-4 sm:p-6 md:p-10">

          {/* Notebook Title */}
          <input
            type="text"
            value={pages[currentPage]?.title || ""}
            onChange={(e) => updateTitle(e.target.value)}
            placeholder="Enter your title..."
            className="w-full min-w-0 text-xl sm:text-2xl md:text-3xl font-bold text-[#33235A] bg-transparent border-b-2 border-[#D6C99A] pb-3 mb-4 outline-none"
          />

          {/* Writing Area */}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleEditorInput}
            className="min-h-[400px] sm:min-h-[450px] md:min-h-[550px] w-full text-[#33235A] text-sm sm:text-base leading-7 sm:leading-8 outline-none whitespace-pre-wrap break-words overflow-x-auto"
          />

          {/* Page Navigation */}
          <div className="flex flex-wrap justify-between items-center gap-2 sm:gap-3 mt-6 sm:mt-8 pt-5 border-t border-[#D6C99A]">

            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(0, page - 1))
              }
              disabled={currentPage === 0}
              className="px-3 sm:px-4 py-2 text-sm sm:text-base rounded-lg bg-[#6665B3] text-white hover:bg-[#b493ff] disabled:opacity-40"
            >
              ← Previous
            </button>

            <span className="text-[#33235A] text-sm sm:text-base font-medium">
              Page {currentPage + 1} of {pages.length}
            </span>

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(pages.length - 1, page + 1)
                )
              }
              disabled={currentPage === pages.length - 1}
              className="px-3 sm:px-4 py-2 text-sm sm:text-base rounded-lg bg-[#6665B3] text-white hover:bg-[#b493ff] disabled:opacity-40"
            >
              Next →
            </button>
          </div>

          {/* Add Page */}
          <div className="text-center mt-5">
            <button
              onClick={addPage}
              className="w-full sm:w-auto px-5 sm:px-6 py-3 text-sm sm:text-base rounded-lg bg-[#33235A] text-[#EBD570] font-semibold hover:bg-[#6665B3] transition"
            >
              + Add New Page
            </button>
          </div>

          {/* Responsive Toolbar */}
          <div className="mt-6 sm:mt-8 pt-5 border-t border-[#D6C99A]">
            <Toolbar editorRef={editorRef} />
          </div>

        </div>
      </main>

      {/* Right Sidebar - Desktop Only */}
      <aside className="hidden lg:block w-64 shrink-0">
        <Sidebar />
      </aside>

    </div>
  );
}

export default Notes;