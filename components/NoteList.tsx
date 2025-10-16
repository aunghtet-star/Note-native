
import React from 'react';
import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
  onSelectNote: (id: string) => void;
}

const NoteListItem: React.FC<{ note: Note; onSelect: (id: string) => void }> = ({ note, onSelect }) => {
  const contentSnippet = note.content.substring(0, 100) + (note.content.length > 100 ? '...' : '');
  const formattedDate = new Date(note.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      className="bg-secondary p-4 rounded-lg mb-3 cursor-pointer hover:bg-accent transition-colors duration-200 shadow"
      onClick={() => onSelect(note.id)}
    >
      <h2 className="text-lg font-semibold text-text-primary truncate">{note.title}</h2>
      <p className="text-sm text-text-secondary mt-1">{contentSnippet || 'No content'}</p>
      <p className="text-xs text-text-secondary mt-3 text-right">{formattedDate}</p>
    </div>
  );
};


const NoteList: React.FC<NoteListProps> = ({ notes, onSelectNote }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center text-text-secondary py-16">
        <p className="text-lg">No notes yet.</p>
        <p>Click the green '+' button to create one!</p>
      </div>
    );
  }

  return (
    <div>
      {notes.map(note => (
        <NoteListItem key={note.id} note={note} onSelect={onSelectNote} />
      ))}
    </div>
  );
};

export default NoteList;
