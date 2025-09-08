import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Download, 
  Upload,
  Search
} from 'lucide-react';
import { categories } from '../data/flashcards';

const ContentManager = ({ flashcards, onAddCard, onUpdateCard, onDeleteCard }) => {
  const [editingCard, setEditingCard] = useState(null);
  const [newCard, setNewCard] = useState({
    front: '',
    back: '',
    category: '',
    difficulty: 2
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter cards based on search and category
  const filteredCards = flashcards.filter(card => {
    const matchesSearch = card.front.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.back.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddCard = () => {
    if (newCard.front && newCard.back && newCard.category) {
      const card = {
        id: `card-${Date.now()}`,
        ...newCard,
        lastReviewed: null,
        reviewCount: 0,
        isMarked: false
      };
      onAddCard(card);
      setNewCard({ front: '', back: '', category: '', difficulty: 2 });
    }
  };

  const handleUpdateCard = (cardId, updates) => {
    onUpdateCard(cardId, updates);
    setEditingCard(null);
  };

  const handleExportData = () => {
    const data = {
      categories,
      flashcards,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ihk-lernkarten-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.flashcards && Array.isArray(data.flashcards)) {
            data.flashcards.forEach(card => onAddCard(card));
            alert('Daten erfolgreich importiert!');
          }
        } catch (error) {
          alert('Fehler beim Importieren der Daten');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold mb-2">Content Management</h2>
        <p className="text-muted-foreground">
          Verwalte und erweitere deine Lernkarten
        </p>
      </div>

      {/* Import/Export */}
      <Card>
        <CardHeader>
          <CardTitle>Daten verwalten</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Button onClick={handleExportData} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exportieren
          </Button>
          <div>
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              style={{ display: 'none' }}
              id="import-file"
            />
            <Button 
              onClick={() => document.getElementById('import-file').click()}
              variant="outline"
            >
              <Upload className="w-4 h-4 mr-2" />
              Importieren
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Add New Card */}
      <Card>
        <CardHeader>
          <CardTitle>Neue Lernkarte hinzufügen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="new-front">Vorderseite (Begriff)</Label>
              <Input
                id="new-front"
                value={newCard.front}
                onChange={(e) => setNewCard({ ...newCard, front: e.target.value })}
                placeholder="Begriff oder Frage"
              />
            </div>
            <div>
              <Label htmlFor="new-category">Kategorie</Label>
              <Select 
                value={newCard.category} 
                onValueChange={(value) => setNewCard({ ...newCard, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Kategorie wählen" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="new-back">Rückseite (Erklärung)</Label>
            <Textarea
              id="new-back"
              value={newCard.back}
              onChange={(e) => setNewCard({ ...newCard, back: e.target.value })}
              placeholder="Detaillierte Erklärung des Begriffs"
              rows={3}
            />
          </div>
          
          <div className="flex justify-between items-center">
            <div>
              <Label htmlFor="new-difficulty">Schwierigkeit</Label>
              <Select 
                value={newCard.difficulty.toString()} 
                onValueChange={(value) => setNewCard({ ...newCard, difficulty: parseInt(value) })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map(level => (
                    <SelectItem key={level} value={level.toString()}>
                      Level {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <Button onClick={handleAddCard}>
              <Plus className="w-4 h-4 mr-2" />
              Karte hinzufügen
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Karten durchsuchen</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Karten durchsuchen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle Kategorien</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.title.split(' ').slice(0, 3).join(' ')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Cards List */}
      <Card>
        <CardHeader>
          <CardTitle>
            Lernkarten ({filteredCards.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCards.map(card => (
              <div key={card.id} className="border rounded-lg p-4">
                {editingCard === card.id ? (
                  <EditCardForm
                    card={card}
                    onSave={(updates) => handleUpdateCard(card.id, updates)}
                    onCancel={() => setEditingCard(null)}
                  />
                ) : (
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold">{card.front}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {card.back}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingCard(card.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onDeleteCard(card.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>
                        Kategorie: {categories.find(cat => cat.id === card.category)?.title}
                      </span>
                      <span>
                        Schwierigkeit: {card.difficulty}/5 | 
                        Wiederholungen: {card.reviewCount}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {filteredCards.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Keine Karten gefunden
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const EditCardForm = ({ card, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    front: card.front,
    back: card.back,
    category: card.category,
    difficulty: card.difficulty
  });

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Vorderseite</Label>
          <Input
            value={formData.front}
            onChange={(e) => setFormData({ ...formData, front: e.target.value })}
          />
        </div>
        <div>
          <Label>Kategorie</Label>
          <Select 
            value={formData.category} 
            onValueChange={(value) => setFormData({ ...formData, category: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div>
        <Label>Rückseite</Label>
        <Textarea
          value={formData.back}
          onChange={(e) => setFormData({ ...formData, back: e.target.value })}
          rows={3}
        />
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <Label>Schwierigkeit</Label>
          <Select 
            value={formData.difficulty.toString()} 
            onValueChange={(value) => setFormData({ ...formData, difficulty: parseInt(value) })}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map(level => (
                <SelectItem key={level} value={level.toString()}>
                  Level {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={handleSave} size="sm">
            <Save className="w-4 h-4 mr-1" />
            Speichern
          </Button>
          <Button onClick={onCancel} variant="outline" size="sm">
            <X className="w-4 h-4 mr-1" />
            Abbrechen
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContentManager;

