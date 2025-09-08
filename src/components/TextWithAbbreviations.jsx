import { useState, useEffect, useRef } from 'react';
import { processTextWithAbbreviations, findAbbreviation } from '../utils/abbreviations';
import AbbreviationModal from './AbbreviationModal';

const TextWithAbbreviations = ({ text, onNavigateToCard, className = "" }) => {
  const [selectedAbbreviation, setSelectedAbbreviation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      const processedHTML = processTextWithAbbreviations(text);
      textRef.current.innerHTML = processedHTML;

      // Add click event listeners to abbreviation links
      const abbreviationLinks = textRef.current.querySelectorAll('.abbreviation-link');
      abbreviationLinks.forEach(link => {
        link.addEventListener('click', handleAbbreviationClick);
      });

      // Cleanup function
      return () => {
        abbreviationLinks.forEach(link => {
          link.removeEventListener('click', handleAbbreviationClick);
        });
      };
    }
  }, [text]);

  const handleAbbreviationClick = (event) => {
    event.preventDefault();
    const abbr = event.target.getAttribute('data-abbr');
    const abbreviation = findAbbreviation(abbr);
    
    if (abbreviation) {
      setSelectedAbbreviation(abbreviation);
      setIsModalOpen(true);
    }
  };

  const handleNavigateToCard = (abbr) => {
    setIsModalOpen(false);
    if (onNavigateToCard) {
      onNavigateToCard(abbr);
    }
  };

  return (
    <>
      <div 
        ref={textRef}
        className={className}
      />
      
      <AbbreviationModal
        abbreviation={selectedAbbreviation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNavigateToCard={handleNavigateToCard}
      />
    </>
  );
};

export default TextWithAbbreviations;

