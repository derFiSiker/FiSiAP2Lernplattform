import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, Plus, Save, X, Search } from 'lucide-react';
import { abbreviations as initialAbbreviations } from '../utils/abbreviations';

const AbbreviationManager = () => {
  const [abbreviations, setAbbreviations] = useState(initialAbbreviations);
  const [editingId, setEditingId] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newAbbreviation, setNewAbbreviation] = useState({
    abbreviation: '',
    fullForm: '',
    explanation: ''
  });

  // Load abbreviations from localStorage on mount
  useEffect(() => {
    const savedAbbreviations = localStorage.getItem('ihk-abbreviations');
    if (savedAbbreviations) {
      setAbbreviations(JSON.parse(savedAbbreviations));
    }
  }, []);

  // Save abbreviations to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('ihk-abbreviations', JSON.stringify(abbreviations));
  }, [abbreviations]);

  const filteredAbbreviations = Object.entries(abbreviations).filter(([abbr, data]) =>
    abbr.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.fullForm.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.explanation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    if (newAbbreviation.abbreviation && newAbbreviation.fullForm && newAbbreviation.explanation) {
      setAbbreviations(prev => ({
        ...prev,
        [newAbbreviation.abbreviation]: {
          fullForm: newAbbreviation.fullForm,
          explanation: newAbbreviation.explanation
        }
      }));
      setNewAbbreviation({ abbreviation: '', fullForm: '', explanation: '' });
      setIsAdding(false);
    }
  };

  const handleEdit = (abbreviation, data) => {
    setEditingId(abbreviation);
    setNewAbbreviation({
      abbreviation,
      fullForm: data.fullForm,
      explanation: data.explanation
    });
  };

  const handleSave = () => {
    if (editingId && newAbbreviation.fullForm && newAbbreviation.explanation) {
      setAbbreviations(prev => {
        const updated = { ...prev };
        // If abbreviation changed, delete old key
        if (editingId !== newAbbreviation.abbreviation) {
          delete updated[editingId];
        }
        updated[newAbbreviation.abbreviation] = {
          fullForm: newAbbreviation.fullForm,
          explanation: newAbbreviation.explanation
        };
        return updated;
      });
      setEditingId(null);
      setNewAbbreviation({ abbreviation: '', fullForm: '', explanation: '' });
    }
  };

  const handleDelete = (abbreviation) => {
    if (confirm(`Möchten Sie die Abkürzung "${abbreviation}" wirklich löschen?`)) {
      setAbbreviations(prev => {
        const updated = { ...prev };
        delete updated[abbreviation];
        return updated;
      });
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setNewAbbreviation({ abbreviation: '', fullForm: '', explanation: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Abkürzungen verwalten</h2>
        <Button onClick={() => setIsAdding(true)} disabled={isAdding || editingId}>
          <Plus className="w-4 h-4 mr-2" />
          Neue Abkürzung
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Abkürzungen durchsuchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Add new abbreviation form */}
      {isAdding && (
        <Card>
          <CardHeader>
            <CardTitle>Neue Abkürzung hinzufügen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="new-abbreviation">Abkürzung</Label>
              <Input
                id="new-abbreviation"
                value={newAbbreviation.abbreviation}
                onChange={(e) => setNewAbbreviation(prev => ({ ...prev, abbreviation: e.target.value }))}
                placeholder="z.B. API"
              />
            </div>
            <div>
              <Label htmlFor="new-fullform">Vollständiger Begriff</Label>
              <Input
                id="new-fullform"
                value={newAbbreviation.fullForm}
                onChange={(e) => setNewAbbreviation(prev => ({ ...prev, fullForm: e.target.value }))}
                placeholder="z.B. Application Programming Interface"
              />
            </div>
            <div>
              <Label htmlFor="new-explanation">Erklärung</Label>
              <Textarea
                id="new-explanation"
                value={newAbbreviation.explanation}
                onChange={(e) => setNewAbbreviation(prev => ({ ...prev, explanation: e.target.value }))}
                placeholder="Detaillierte Erklärung der Abkürzung..."
                rows={3}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAdd}>
                <Save className="w-4 h-4 mr-2" />
                Speichern
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="w-4 h-4 mr-2" />
                Abbrechen
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{Object.keys(abbreviations).length}</div>
            <div className="text-sm text-muted-foreground">Gesamt Abkürzungen</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{filteredAbbreviations.length}</div>
            <div className="text-sm text-muted-foreground">Gefilterte Ergebnisse</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {Object.keys(abbreviations).length - Object.keys(initialAbbreviations).length}
            </div>
            <div className="text-sm text-muted-foreground">Benutzerdefiniert</div>
          </CardContent>
        </Card>
      </div>

      {/* Abbreviations list */}
      <div className="grid gap-4">
        {filteredAbbreviations.map(([abbreviation, data]) => (
          <Card key={abbreviation}>
            <CardContent className="p-4">
              {editingId === abbreviation ? (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor={`edit-abbreviation-${abbreviation}`}>Abkürzung</Label>
                    <Input
                      id={`edit-abbreviation-${abbreviation}`}
                      value={newAbbreviation.abbreviation}
                      onChange={(e) => setNewAbbreviation(prev => ({ ...prev, abbreviation: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`edit-fullform-${abbreviation}`}>Vollständiger Begriff</Label>
                    <Input
                      id={`edit-fullform-${abbreviation}`}
                      value={newAbbreviation.fullForm}
                      onChange={(e) => setNewAbbreviation(prev => ({ ...prev, fullForm: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`edit-explanation-${abbreviation}`}>Erklärung</Label>
                    <Textarea
                      id={`edit-explanation-${abbreviation}`}
                      value={newAbbreviation.explanation}
                      onChange={(e) => setNewAbbreviation(prev => ({ ...prev, explanation: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSave}>
                      <Save className="w-4 h-4 mr-2" />
                      Speichern
                    </Button>
                    <Button variant="outline" onClick={handleCancel}>
                      <X className="w-4 h-4 mr-2" />
                      Abbrechen
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="font-mono">
                        {abbreviation}
                      </Badge>
                      <span className="font-semibold">{data.fullForm}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{data.explanation}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(abbreviation, data)}
                      disabled={editingId || isAdding}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(abbreviation)}
                      disabled={editingId || isAdding}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAbbreviations.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            {searchTerm ? 'Keine Abkürzungen gefunden.' : 'Keine Abkürzungen vorhanden.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AbbreviationManager;

