
import React, { useState, useCallback, useMemo } from 'react';
import { Note } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import NoteList from './components/NoteList';
import NoteView from './components/NoteView';
import AddNoteButton from './components/AddNoteButton';

const App: React.FC = () => {
  const [notes, setNotes] = useLocalStorage<Note[]>('notes', []);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  const handleSelectNote = (id: string) => {
    setSelectedNoteId(id);
  };

  const handleBackToList = () => {
    setSelectedNoteId(null);
  };

  const handleAddNote = () => {
    const newNote: Note = {
      id: new Date().toISOString(),
      title: 'New Note',
      content: '',
      createdAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
    setSelectedNoteId(newNote.id);
  };

  const handleSaveNote = useCallback((updatedNote: Note) => {
    setNotes(prevNotes => 
      prevNotes.map(note => note.id === updatedNote.id ? updatedNote : note)
    );
    setSelectedNoteId(null);
  }, [setNotes]);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    setSelectedNoteId(null);
  }, [setNotes]);

  const selectedNote = useMemo(() => 
    notes.find(note => note.id === selectedNoteId), 
    [notes, selectedNoteId]
  );
  
  const sortedNotes = useMemo(() => 
    [...notes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [notes]
  );

  return (
    <div className="bg-primary text-text-primary min-h-screen font-sans">
      <div className="container mx-auto max-w-2xl">
        <header className="bg-secondary p-4 shadow-md sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-center text-text-primary">
            {selectedNote ? 'Edit Note' : 'Gemini Notes'}
          </h1>
        </header>
        <main className="p-4">
          {selectedNote ? (
            <NoteView 
              note={selectedNote} 
              onSave={handleSaveNote}
              onDelete={handleDeleteNote}
              onBack={handleBackToList} 
            />
          ) : (
            <>
              <NoteList notes={sortedNotes} onSelectNote={handleSelectNote} />
              <AddNoteButton onAdd={handleAddNote} />
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
