import React from 'react';
import { useNavigate } from 'react-router-dom';

const BackButton: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-dark font-medium transition-colors mb-4 group"
      aria-label="Go back to the previous page"
    >
      <ion-icon name="arrow-back-outline"></ion-icon>
      <span>Back</span>
    </button>
  );
};

export default BackButton;
