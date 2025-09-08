import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, RotateCcw, Star, StarOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TextWithAbbreviations from './TextWithAbbreviations';

const FlashcardCarousel = ({ cards, onCardUpdate, onNavigateToCard }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);

  const currentCard = cards[currentIndex];

  useEffect(() => {
    setIsFlipped(false);
  }, [currentIndex]);

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      setDirection(1);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped && currentCard) {
      // Mark as reviewed when flipping to back
      const updatedCard = {
        ...currentCard,
        lastReviewed: new Date().toISOString(),
        reviewCount: currentCard.reviewCount + 1
      };
      onCardUpdate(updatedCard);
    }
  };

  const toggleFavorite = () => {
    if (currentCard) {
      const updatedCard = {
        ...currentCard,
        isMarked: !currentCard.isMarked
      };
      onCardUpdate(updatedCard);
    }
  };

  const updateDifficulty = (difficulty) => {
    if (currentCard) {
      const updatedCard = {
        ...currentCard,
        difficulty
      };
      onCardUpdate(updatedCard);
    }
  };

  if (!currentCard) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Keine Karten verfügbar</p>
      </div>
    );
  }

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const flipVariants = {
    front: { rotateY: 0 },
    back: { rotateY: 180 }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Counter */}
      <div className="text-center mb-4">
        <span className="text-sm text-muted-foreground">
          {currentIndex + 1} von {cards.length}
        </span>
      </div>

      {/* Card Container */}
      <div className="relative h-80 mb-6 perspective-1000">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0"
          >
            <motion.div
              variants={flipVariants}
              animate={isFlipped ? "back" : "front"}
              transition={{ duration: 0.6 }}
              className="w-full h-full preserve-3d cursor-pointer"
              onClick={flipCard}
            >
              {/* Front of card */}
              <Card className="absolute inset-0 backface-hidden border-2 hover:border-primary/50 transition-colors flex items-center justify-center">
                <CardContent className="p-8 text-center">
                  <TextWithAbbreviations 
                    text={currentCard.front}
                    onNavigateToCard={onNavigateToCard}
                    className="text-2xl font-bold mb-4"
                  />
                  <p className="text-sm text-muted-foreground">
                    Klicken zum Umdrehen
                  </p>
                </CardContent>
              </Card>

              {/* Back of card */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 border-2 border-primary/50">
                <CardContent className="flex flex-col justify-center h-full p-8">
                  <div className="text-center">
                    <TextWithAbbreviations 
                      text={currentCard.front}
                      onNavigateToCard={onNavigateToCard}
                      className="text-lg font-semibold mb-4 text-primary"
                    />
                    <TextWithAbbreviations 
                      text={currentCard.back}
                      onNavigateToCard={onNavigateToCard}
                      className="text-base leading-relaxed"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={prevCard}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Zurück
        </Button>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={flipCard}
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            Umdrehen
          </Button>
          
          <Button
            variant={currentCard.isMarked ? "default" : "outline"}
            size="sm"
            onClick={toggleFavorite}
          >
            {currentCard.isMarked ? (
              <Star className="w-4 h-4 fill-current" />
            ) : (
              <StarOff className="w-4 h-4" />
            )}
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={nextCard}
          disabled={currentIndex === cards.length - 1}
        >
          Weiter
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      {/* Difficulty Rating */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">Schwierigkeit bewerten:</p>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((level) => (
            <Button
              key={level}
              variant={currentCard.difficulty === level ? "default" : "outline"}
              size="sm"
              onClick={() => updateDifficulty(level)}
              className="w-8 h-8 p-0"
            >
              {level}
            </Button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          1 = Sehr einfach, 5 = Sehr schwer
        </p>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="text-center mt-4 text-xs text-muted-foreground">
        <p>Tastenkürzel: ← Zurück | → Weiter | Leertaste Umdrehen</p>
      </div>
    </div>
  );
};

export default FlashcardCarousel;

