import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CheckCircle, Circle, ChevronRight, Play, BookOpen } from "lucide-react";
import { getCardsByCategory } from "../data/flashcards";

const CategoryOverview = ({ categories, flashcards, onCategorySelect, onToggleComplete }) => {
  const getCategoryProgress = (categoryId) => {
    const categoryCards = getCardsByCategory(categoryId, flashcards);
    const learnedCards = categoryCards.filter(card => card.reviewCount > 0).length;
    return categoryCards.length > 0 ? (learnedCards / categoryCards.length) * 100 : 0;
  };

  const getCategoryStats = (categoryId) => {
    const categoryCards = getCardsByCategory(categoryId, flashcards);
    const reviewedCards = categoryCards.filter(card => card.reviewCount > 0).length;
    const markedCards = categoryCards.filter(card => card.isMarked).length;
    
    return {
      total: categoryCards.length,
      reviewed: reviewedCards.length,
      marked: markedCards.length
    };
  };

  const renderSubcategories = (subcategories) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {subcategories.map((subcategory) => {
          const progress = getCategoryProgress(subcategory.id);
          const stats = getCategoryStats(subcategory.id);

          return (
            <Card key={subcategory.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg leading-tight mb-2">
                      {subcategory.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {subcategory.description}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onToggleComplete(subcategory.id)}
                    className="ml-2 p-1"
                  >
                    {subcategory.completed ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Fortschritt</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-2 text-center text-sm mb-4">
                  <div>
                    <div className="font-semibold">{stats.total}</div>
                    <div className="text-muted-foreground">Karten</div>
                  </div>
                  <div>
                    <div className="font-semibold text-blue-500">{stats.reviewed}</div>
                    <div className="text-muted-foreground">Gelernt</div>
                  </div>
                  <div>
                    <div className="font-semibold text-yellow-500">{stats.marked}</div>
                    <div className="text-muted-foreground">Markiert</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => onCategorySelect(subcategory.id)}
                    className="flex-1"
                    size="sm"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Lernen
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onCategorySelect(subcategory.id, 'review')}
                  >
                    <BookOpen className="w-4 h-4" />
                  </Button>
                </div>

                {/* Category Status */}
                {subcategory.completed && (
                  <div className="mt-2 text-center">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Abgeschlossen
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <div key={category.id}>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            {category.title} <ChevronRight className="w-5 h-5" />
          </h2>
          {renderSubcategories(category.subcategories)}
        </div>
      ))}
    </div>
  );
};

export default CategoryOverview;

