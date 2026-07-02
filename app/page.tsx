"use client";
import AddNoteModal from "@/components/AddNoteModal";
import Header from "@/components/Header";
import NoteCards from "@/components/NoteCards";
import NotesFilter from "@/components/NotesFilter";
import { INote } from "@/tyoes/note";
import { Search } from "lucide-react";
import { nanoid } from "nanoid";
import React, { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const [notes, setNotes] = useState<INote[]>([]);
  const [editNote, setEditNote] = useState<INote | null>(null);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [completeFilter, setCompleteFilter] = useState("all");

  const filteredNotes = useMemo(() => {
    let allNotes = notes;
    const searchQuery = searchText.trim().toLowerCase();
    if (searchQuery) {
      allNotes = allNotes.filter(({ title, description }) => {
        return (
          title.toLowerCase().includes(searchQuery) ||
          description.toLowerCase().includes(searchQuery)
        );
      });
    }

    if (categoryFilter !== "all") {
      allNotes = allNotes.filter(({ category }) => category === categoryFilter);
    }
    if (completeFilter !== "all") {
      const isComplete = completeFilter === "complete" ? true : false;
      allNotes = allNotes.filter(
        ({ isComplete: noteIsComplete }) => noteIsComplete === isComplete,
      );
    }
    return allNotes;
  }, [notes, searchText, categoryFilter, completeFilter]);

  const handleAddNote = (formData: INote) => {
    if (editNote) {
      setNotes((prev) =>
        prev.map((note) => (note.id === editNote.id ? formData : note)),
      );
    } else {
      setNotes((prev) => [...prev, { ...formData, id: nanoid() }]);
    }
    setShowAddNoteModal(false);
  };

  const onToggleComplete = (noteId: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === noteId ? { ...note, isComplete: !note.isComplete } : note,
      ),
    );
  };

  const handleEdit = (note: INote) => {
    setShowAddNoteModal(true);
    setEditNote(note);
  };
  const handleDelete = (noteId: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  useEffect(() => {
    const storeNotes = localStorage.getItem("notes");
    if (storeNotes) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotes(JSON.parse(storeNotes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  return (
    <>
      <Header
        setShowAddNoteModal={setShowAddNoteModal}
        totalLength={notes.length}
      />
      <div className="max-w-6xl mx-auto px-4">
        <div className="relative w-full border border-athens-gray mt-4 rounded-md overflow-hidden">
          <Search className="h-4 w-4 absolute top-1/2 -translate-y-1/2 left-3 text-pale-sky" />
          <input
            placeholder="Search notes..."
            className="pl-10 text-sm w-full py-2 px-3 bg-white outline-none"
            value={searchText}
            onChange={onChange}
          />
        </div>
        <NotesFilter
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          completeFilter={completeFilter}
          setCompleteFilter={setCompleteFilter}
        />
      </div>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {filteredNotes.map((note) => (
            <NoteCards
              key={note.id}
              note={note}
              onToggleComplete={onToggleComplete}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      </div>
      {showAddNoteModal ? (
        <AddNoteModal
          showAddNoteModal={showAddNoteModal}
          setShowAddNoteModal={setShowAddNoteModal}
          handleAddNote={handleAddNote}
          editNote={editNote}
          setEditNote={setEditNote}
        />
      ) : null}
    </>
  );
}
