
import React, { useState, useEffect } from 'react';
import type { Note } from '../types';
import { summarizeNote } from '../services/geminiService';

interface NoteViewProps {
  note: Note;
  onSave: (note: Note) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

const NoteView: React.FC<NoteViewProps> = ({ note, onSave, onDelete, onBack }) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setSummary(null);
  }, [note]);

  const handleSave = () => {
    onSave({ ...note, title, content });
  };
  
  const handleDelete = () => {
      if (window.confirm("Are you sure you want to delete this note?")) {
        onDelete(note.id);
      }
  };

  const handleSummarize = async () => {
      setIsSummarizing(true);
      setSummary(null);
      const result = await summarizeNote(content);
      setSummary(result);
      setIsSummarizing(false);
  }

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note Title"
          className="w-full bg-secondary p-3 rounded-md text-xl font-bold text-text-primary border border-accent focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </div>
      <div className="flex-grow mb-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing..."
          className="w-full h-64 bg-secondary p-3 rounded-md text-text-primary border border-accent resize-none focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </div>

      {summary && (
        <div className="mb-4 p-4 bg-accent rounded-lg">
            <h3 className="text-md font-bold text-brand-blue mb-2">AI Summary</h3>
            <p className="text-sm text-text-secondary whitespace-pre-wrap">{summary}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={handleSummarize}
          disabled={isSummarizing || !content.trim()}
          className="w-full bg-brand-blue text-white font-bold py-2 px-4 rounded-md transition-colors hover:bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSummarizing ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          )}
          {isSummarizing ? 'Summarizing...' : 'Summarize'}
        </button>
         <button
            onClick={handleSave}
            className="w-full bg-brand-green text-white font-bold py-2 px-4 rounded-md transition-colors hover:bg-green-500"
        >
            Save & Close
        </button>
      </div>

       <div className="grid grid-cols-2 gap-3">
        <button
            onClick={onBack}
            className="w-full bg-accent text-text-primary font-bold py-2 px-4 rounded-md transition-colors hover:bg-gray-600"
        >
            Back
        </button>
        <button
            onClick={handleDelete}
            className="w-full bg-brand-red text-white font-bold py-2 px-4 rounded-md transition-colors hover:bg-red-500"
        >
            Delete
        </button>
       </div>

    </div>
  );
};

export default NoteView;
