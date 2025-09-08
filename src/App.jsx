import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Home, 
  BookOpen, 
  BarChart3, 
  Settings, 
  Moon, 
  Sun,
  ArrowLeft,
  Menu,
  X
} from 'lucide-react';
import './App.css';

// Import components
import Dashboard from './components/Dashboard';
import CategoryOverview from './components/CategoryOverview';
import FlashcardCarousel from './components/FlashcardCarousel';
import Statistics from './components/Statistics';
import ContentManager from './components/ContentManager';
import AbbreviationManager from './components/AbbreviationManager';
import CategoryManager from './components/CategoryManager';

// Import data
import { categories as initialCategories, flashcards as initialFlashcards, getCardsByCategory } from './data/flashcards';

function App() {
  // State management
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState(initialCategories);
  const [flashcards, setFlashcards] = useState(initialFlashcards);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCategories = localStorage.getItem('ihk-categories');
    const savedFlashcards = localStorage.getItem('ihk-flashcards');
    const savedTheme = localStorage.getItem('ihk-theme');

    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    }
    if (savedFlashcards) {
      setFlashcards(JSON.parse(savedFlashcards));
    }
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save data to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('ihk-categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('ihk-flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem('ihk-theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Event handlers
  const handleCategorySelect = (categoryId, mode = 'learn') => {
    setSelectedCategory(categoryId);
    setCurrentView('flashcards');
    setIsMobileMenuOpen(false);
  };

  const handleStartLearning = (categoryId) => {
    handleCategorySelect(categoryId);
  };

  const handleToggleCategoryComplete = (categoryId) => {
    setCategories(prev => prev.map(cat => 
      cat.id === categoryId ? { ...cat, completed: !cat.completed } : cat
    ));
  };

  const handleCardUpdate = (updatedCard) => {
    setFlashcards(prev => prev.map(card => 
      card.id === updatedCard.id ? updatedCard : card
    ));
  };

  const handleAddCard = (newCard) => {
    setFlashcards(prev => [...prev, newCard]);
  };

  const handleUpdateCard = (cardId, updates) => {
    setFlashcards(prev => prev.map(card => 
      card.id === cardId ? { ...card, ...updates } : card
    ));
  };

  const handleDeleteCard = (cardId) => {
    if (confirm('Möchtest du diese Karte wirklich löschen?')) {
      setFlashcards(prev => prev.filter(card => card.id !== cardId));
    }
  };

  const handleUpdateCategories = (updatedCategories) => {
    setCategories(updatedCategories);
  };

  const handleNavigateToCard = (abbreviation) => {
    // Find a card that contains this abbreviation
    const foundCard = flashcards.find(card => 
      card.front.includes(abbreviation) || card.back.includes(abbreviation)
    );
    
    if (foundCard) {
      // Navigate to the category containing this card
      setSelectedCategory(foundCard.category);
      setCurrentView('flashcards');
    }
  };

  const handleBackToCategories = () => {
    setCurrentView('categories');
    setSelectedCategory(null);
    setIsMobileMenuOpen(false);
  };

  const handleNavigation = (view) => {
    setCurrentView(view);
    setSelectedCategory(null);
    setIsMobileMenuOpen(false);
  };

  // Get current category cards
  const currentCategoryCards = selectedCategory ? getCardsByCategory(selectedCategory) : [];
  const currentCategoryInfo = selectedCategory ? categories.find(cat => cat.id === selectedCategory) : null;

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'categories', label: 'Kategorien', icon: BookOpen },
    { id: 'statistics', label: 'Statistiken', icon: BarChart3 },
    { id: 'content', label: 'Verwaltung', icon: Settings },
    { id: 'abbreviations', label: 'Abkürzungen', icon: BookOpen },
    { id: 'category-management', label: 'Kategorie-Verwaltung', icon: Settings },
  ];

  // Render main content
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            categories={categories}
            flashcards={flashcards}
            onStartLearning={handleStartLearning}
          />
        );
      case 'categories':
        return (
          <div className="space-y-6">
            <div className="text-center py-4">
              <h2 className="text-2xl font-bold mb-2">Lernkategorien</h2>
              <p className="text-muted-foreground">
                Wähle eine Kategorie zum Lernen aus
              </p>
            </div>
            <CategoryOverview 
              categories={categories}
              flashcards={flashcards}
              onCategorySelect={handleCategorySelect}
              onToggleComplete={handleToggleCategoryComplete}
            />
          </div>
        );
      case 'flashcards':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                onClick={handleBackToCategories}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Zurück
              </Button>
              <div>
                <h2 className="text-xl font-bold">{currentCategoryInfo?.title}</h2>
                <p className="text-sm text-muted-foreground">
                  {currentCategoryInfo?.description}
                </p>
              </div>
            </div>
            <FlashcardCarousel 
              cards={currentCategoryCards}
              onCardUpdate={handleCardUpdate}
              onNavigateToCard={handleNavigateToCard}
            />
          </div>
        );
      case 'statistics':
        return <Statistics flashcards={flashcards} />;
      case 'content':
        return (
          <ContentManager 
            flashcards={flashcards}
            onAddCard={handleAddCard}
            onUpdateCard={handleUpdateCard}
            onDeleteCard={handleDeleteCard}
          />
        );
      case 'abbreviations':
        return <AbbreviationManager />;
      case 'category-management':
        return (
          <CategoryManager 
            categories={categories}
            onUpdateCategories={handleUpdateCategories}
            flashcards={flashcards}
          />
        );
      default:
        return <Dashboard categories={categories} flashcards={flashcards} onStartLearning={handleStartLearning} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <h1 className="text-xl font-bold">IHK Lernplattform</h1>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsDarkMode(!isDarkMode)}
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <aside className={`
            ${isMobileMenuOpen ? 'block' : 'hidden'} 
            md:block w-full md:w-64 space-y-2
            ${isMobileMenuOpen ? 'fixed inset-0 z-50 bg-background p-4 pt-20' : ''}
          `}>
            <Card className="p-4">
              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={currentView === item.id ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => handleNavigation(item.id)}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  );
                })}
              </nav>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default App;

