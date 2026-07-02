import { CATEGORIES, DEFAULT_EMOJIS } from "@/constants";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Switch } from "@/shared/ui/switch";
import { Textarea } from "@/shared/ui/textarea";
import { INote } from "@/tyoes/note"; // ✅ fixed typo
import clsx from "clsx";
import { useState } from "react";

const AddNoteModal = ({
  showAddNoteModal,
  setShowAddNoteModal,
  handleAddNote,
  editNote,
  setEditNote,
}: {
  showAddNoteModal: boolean;
  setShowAddNoteModal: (open: boolean) => void;
  handleAddNote: (note: INote) => void;
  editNote: INote | null;
  setEditNote: (note: INote | null) => void;
}) => {
  const [formData, setFormData] = useState<INote>(
    editNote
      ? editNote
      : {
          icon: "📚",
          title: "",
          description: "",
          category: "work",
          isComplete: false,
          id: "",
        },
  );

  const dialogTitle = editNote ? "Edit Note" : "Add Note";
  const dialogBtnTitle = editNote ? "Update Note" : "Add Note";

  const onOpenChange = () => {
    setShowAddNoteModal(false);
    setEditNote(null);
  };

  const onchange = (key: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const onAddNoteClick = () => {
    handleAddNote(formData);
  };

  const onCancelBtnClick = () => {
    setShowAddNoteModal(false);
    setEditNote(null);
  };
  return (
    <Dialog open={showAddNoteModal} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-6 mt-2">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-sm">
              Icon <span className="text-destructive"></span>
            </label>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_EMOJIS.map((emoji, index) => (
                <button
                  key={index}
                  className={clsx(
                    "cursor-pointer text-2xl p-2 rounded-lg",
                    formData.icon === emoji
                      ? "bg-cornflower-blue/10 ring-2 ring-cornflower-blue"
                      : "hover:bg-athens-gray",
                  )}
                  onClick={() => onchange("icon", emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-sm">
              Title <span className="text-destructive">*</span>
            </label>
            <Input
              className="bg-alabaster"
              placeholder="Note title..."
              value={formData.title}
              onChange={(e) => onchange("title", e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-sm">
              Description <span className="text-destructive">*</span>
            </label>
            <Textarea
              className="bg-alabaster resize-none min-h-24"
              placeholder="Add a description..."
              value={formData.description}
              onChange={(e) => onchange("description", e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-sm">
              Category <span className="text-destructive">*</span>
            </label>
            <Select
              value={formData.category}
              onValueChange={(value) => onchange("category", value)}
            >
              <SelectTrigger className="bg-alabaster w-full cursor-pointer">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {CATEGORIES.map((category) => (
                  <SelectItem
                    key={category.value}
                    value={category.value}
                    className="cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${category.color}`}
                      ></span>
                      {category.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-between items-center">
            <label className="font-medium text-sm">
              Mark as complete <span className="text-destructive">*</span>
            </label>
            <Switch
              checked={formData.isComplete}
              onCheckedChange={(value) => onchange("isComplete", value)}
              className="cursor-pointer"
            />
          </div>
        </div>
        <DialogFooter className="mt-8">
          <Button
            className="cursor-pointer bg-transparent text-black border border-athens-gray hover:bg-transparent w-full sm:w-auto"
            onClick={onCancelBtnClick}
          >
            Cancel
          </Button>
          <Button
            className="cursor-pointer bg-cornflower-blue text-white hover:bg-cornflower-blue w-full sm:w-auto"
            onClick={onAddNoteClick}
          >
            {dialogBtnTitle}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddNoteModal;
