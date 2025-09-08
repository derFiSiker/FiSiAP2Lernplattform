import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, Plus, Save, X, Search, ChevronRight, ChevronDown, Folder, FolderPlus } from 'lucide-react';
import { getCardsByCategory } from '../data/flashcards';

const CategoryManager = ({ categories, onUpdateCategories, flashcards }) => {
  const [editingId, setEditingId] = useState(null);
  const [isAddingMain, setIsAddingMain] = useState(false);
  const [isAddingSub, setIsAddingSub] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState({});
  const [newCategory, setNewCategory] = useState({
    id: '',
    title: '',
    description: '',
    isSubcategory: false,
    parentId: null
  });

  // Toggle category expansion
  const toggleExpanded = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  // Generate unique ID for new categories
  const generateId = (title, isSubcategory = false, parentId = null) => {
    const baseId = title.toLowerCase()
      .replace(/[äöüß]/g, (match) => {
        const replacements = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss' };
        return replacements[match];
      })
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    
    if (isSubcategory && parentId) {
      const parentNumber = parentId.split('-')[1];
      const subNumber = categories.find(cat => cat.id === parentId)?.subcategories?.length + 1 || 1;
      return `${parentNumber}-${subNumber}-${baseId}`;
    }
    
    return `gebiet-${baseId}`;
  };

  // Get category statistics
  const getCategoryStats = (categoryId) => {
    const categoryCards = getCardsByCategory(categoryId, flashcards);
    return {
      total: categoryCards.length,
      reviewed: categoryCards.filter(card => card.reviewCount > 0).length
    };
  };

  // Handle adding new main category
  const handleAddMainCategory = () => {
    if (newCategory.title && newCategory.description) {
      const id = generateId(newCategory.title);
      const updatedCategories = [...categories, {
        id,
        title: newCategory.title,
        subcategories: []
      }];
      onUpdateCategories(updatedCategories);
      setNewCategory({ id: '', title: '', description: '', isSubcategory: false, parentId: null });
      setIsAddingMain(false);
    }
  };

  // Handle adding new subcategory
  const handleAddSubcategory = (parentId) => {
    if (newCategory.title && newCategory.description) {
      const id = generateId(newCategory.title, true, parentId);
      const updatedCategories = categories.map(cat => {
        if (cat.id === parentId) {
          return {
            ...cat,
            subcategories: [...(cat.subcategories || []), {
              id,
              title: newCategory.title,
              description: newCategory.description,
              completed: false
            }]
          };
        }
        return cat;
      });
      onUpdateCategories(updatedCategories);
      setNewCategory({ id: '', title: '', description: '', isSubcategory: false, parentId: null });
      setIsAddingSub(null);
    }
  };

  // Handle editing category
  const handleEdit = (category, isSubcategory = false, parentId = null) => {
    setEditingId(category.id);
    setNewCategory({
      id: category.id,
      title: category.title,
      description: category.description || '',
      isSubcategory,
      parentId
    });
  };

  // Handle saving edited category
  const handleSave = () => {
    if (newCategory.title) {
      const updatedCategories = categories.map(cat => {
        if (newCategory.isSubcategory) {
          // Editing subcategory
          if (cat.id === newCategory.parentId) {
            return {
              ...cat,
              subcategories: cat.subcategories.map(sub => 
                sub.id === editingId 
                  ? { ...sub, title: newCategory.title, description: newCategory.description }
                  : sub
              )
            };
          }
        } else {
          // Editing main category
          if (cat.id === editingId) {
            return { ...cat, title: newCategory.title };
          }
        }
        return cat;
      });
      onUpdateCategories(updatedCategories);
      setEditingId(null);
      setNewCategory({ id: '', title: '', description: '', isSubcategory: false, parentId: null });
    }
  };

  // Handle deleting category
  const handleDelete = (categoryId, isSubcategory = false, parentId = null) => {
    const categoryName = isSubcategory 
      ? categories.find(cat => cat.id === parentId)?.subcategories?.find(sub => sub.id === categoryId)?.title
      : categories.find(cat => cat.id === categoryId)?.title;
    
    if (confirm(`Möchten Sie die Kategorie "${categoryName}" wirklich löschen? Alle zugehörigen Lernkarten bleiben erhalten, müssen aber neu zugeordnet werden.`)) {
      if (isSubcategory) {
        const updatedCategories = categories.map(cat => {
          if (cat.id === parentId) {
            return {
              ...cat,
              subcategories: cat.subcategories.filter(sub => sub.id !== categoryId)
            };
          }
          return cat;
        });
        onUpdateCategories(updatedCategories);
      } else {
        const updatedCategories = categories.filter(cat => cat.id !== categoryId);
        onUpdateCategories(updatedCategories);
      }
    }
  };

  // Handle cancel
  const handleCancel = () => {
    setEditingId(null);
    setIsAddingMain(false);
    setIsAddingSub(null);
    setNewCategory({ id: '', title: '', description: '', isSubcategory: false, parentId: null });
  };

  // Filter categories based on search
  const filteredCategories = categories.filter(category =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.subcategories?.some(sub => 
      sub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Kategorien verwalten</h2>
        <Button onClick={() => setIsAddingMain(true)} disabled={isAddingMain || editingId}>
          <FolderPlus className="w-4 h-4 mr-2" />
          Neues Gebiet
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Kategorien durchsuchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Add new main category form */}
      {isAddingMain && (
        <Card>
          <CardHeader>
            <CardTitle>Neues Gebiet hinzufügen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="new-main-title">Titel</Label>
              <Input
                id="new-main-title"
                value={newCategory.title}
                onChange={(e) => setNewCategory(prev => ({ ...prev, title: e.target.value }))}
                placeholder="z.B. Gebiet 04: Neue Technologien"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddMainCategory}>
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
            <div className="text-2xl font-bold">{categories.length}</div>
            <div className="text-sm text-muted-foreground">Hauptgebiete</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {categories.reduce((total, cat) => total + (cat.subcategories?.length || 0), 0)}
            </div>
            <div className="text-sm text-muted-foreground">Unterkategorien</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{flashcards.length}</div>
            <div className="text-sm text-muted-foreground">Lernkarten gesamt</div>
          </CardContent>
        </Card>
      </div>

      {/* Categories list */}
      <div className="space-y-4">
        {filteredCategories.map((category) => (
          <Card key={category.id}>
            <CardContent className="p-4">
              {/* Main Category */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded(category.id)}
                    className="p-1"
                  >
                    {expandedCategories[category.id] ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </Button>
                  <Folder className="w-5 h-5 text-blue-500" />
                  {editingId === category.id && !newCategory.isSubcategory ? (
                    <Input
                      value={newCategory.title}
                      onChange={(e) => setNewCategory(prev => ({ ...prev, title: e.target.value }))}
                      className="flex-1"
                    />
                  ) : (
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                  )}
                  <Badge variant="secondary">
                    {category.subcategories?.length || 0} Unterkategorien
                  </Badge>
                </div>
                <div className="flex gap-2">
                  {editingId === category.id && !newCategory.isSubcategory ? (
                    <>
                      <Button size="sm" onClick={handleSave}>
                        <Save className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleCancel}>
                        <X className="w-4 h-4" />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsAddingSub(category.id)}
                        disabled={editingId || isAddingMain || isAddingSub}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(category, false)}
                        disabled={editingId || isAddingMain || isAddingSub}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(category.id, false)}
                        disabled={editingId || isAddingMain || isAddingSub}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* Add subcategory form */}
              {isAddingSub === category.id && (
                <div className="ml-8 mb-4 p-4 border rounded-lg bg-muted/50">
                  <h4 className="font-semibold mb-3">Neue Unterkategorie hinzufügen</h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor={`sub-title-${category.id}`}>Titel</Label>
                      <Input
                        id={`sub-title-${category.id}`}
                        value={newCategory.title}
                        onChange={(e) => setNewCategory(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="z.B. 4.1 Neue Technologie implementieren"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`sub-desc-${category.id}`}>Beschreibung</Label>
                      <Textarea
                        id={`sub-desc-${category.id}`}
                        value={newCategory.description}
                        onChange={(e) => setNewCategory(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Beschreibung der Unterkategorie..."
                        rows={2}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleAddSubcategory(category.id)}>
                        <Save className="w-4 h-4 mr-2" />
                        Speichern
                      </Button>
                      <Button variant="outline" onClick={handleCancel}>
                        <X className="w-4 h-4 mr-2" />
                        Abbrechen
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Subcategories */}
              {expandedCategories[category.id] && category.subcategories && (
                <div className="ml-8 space-y-2">
                  {category.subcategories.map((subcategory) => {
                    const stats = getCategoryStats(subcategory.id);
                    return (
                      <div key={subcategory.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          {editingId === subcategory.id && newCategory.isSubcategory ? (
                            <div className="space-y-2">
                              <Input
                                value={newCategory.title}
                                onChange={(e) => setNewCategory(prev => ({ ...prev, title: e.target.value }))}
                                placeholder="Titel"
                              />
                              <Textarea
                                value={newCategory.description}
                                onChange={(e) => setNewCategory(prev => ({ ...prev, description: e.target.value }))}
                                placeholder="Beschreibung"
                                rows={2}
                              />
                            </div>
                          ) : (
                            <>
                              <h4 className="font-medium">{subcategory.title}</h4>
                              <p className="text-sm text-muted-foreground">{subcategory.description}</p>
                              <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                                <span>{stats.total} Karten</span>
                                <span>{stats.reviewed} gelernt</span>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          {editingId === subcategory.id && newCategory.isSubcategory ? (
                            <>
                              <Button size="sm" onClick={handleSave}>
                                <Save className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="sm" onClick={handleCancel}>
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEdit(subcategory, true, category.id)}
                                disabled={editingId || isAddingMain || isAddingSub}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(subcategory.id, true, category.id)}
                                disabled={editingId || isAddingMain || isAddingSub}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            {searchTerm ? 'Keine Kategorien gefunden.' : 'Keine Kategorien vorhanden.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CategoryManager;

