
import React from 'react';

interface AddNoteButtonProps {
  onAdd: () => void;
}

const AddNoteButton: React.FC<AddNoteButtonProps> = ({ onAdd }) => {
  return (
    <button
      onClick={onAdd}
      className="fixed bottom-6 right-6 bg-brand-green text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-500 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-brand-green"
      aria-label="Add new note"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    </button>
  );
};

export default AddNoteButton;
