import { Plus, StickyNote } from "lucide-react";

const Header = ({
  setShowAddNoteModal,
  totalLength,
}: {
  setShowAddNoteModal: (open: boolean) => void;
  totalLength: number;
}) => {
  return (
    <div className="border-b border-athens-gray py-4">
      <div className="flex justify-between items-center max-w-6xl m-auto px-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="bg-cornflower-blue w-8 h-8 sm:w-10 sm:h-10 flex justify-center items-center rounded-xl shrink-0">
            <StickyNote className="text-white w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-base sm:text-xl truncate">Notes</h1>
            <p className="text-pale-sky text-xs sm:text-sm">
              {totalLength} {totalLength === 1 ? "Note" : "Notes"}
            </p>
          </div>
        </div>
        <button
          className="flex items-center justify-center gap-2 bg-cornflower-blue shadow-sm text-white font-medium text-sm rounded-md cursor-pointer px-3 py-2 sm:px-4 sm:py-2.5 shrink-0"
          onClick={() => setShowAddNoteModal(true)}
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Notes</span>
        </button>
      </div>
    </div>
  );
};

export default Header;
