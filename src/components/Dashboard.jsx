import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Target, 
  TrendingUp, 
  Calendar,
  Star,
  CheckCircle,
  Clock,
  BarChart3
} from 'lucide-react';

const Dashboard = ({ categories, flashcards, onStartLearning }) => {
  // Calculate overall statistics
  const totalCards = flashcards.length;
  const reviewedCards = flashcards.filter(card => card.reviewCount > 0).length;
  const markedCards = flashcards.filter(card => card.isMarked).length;
  const completedCategories = categories.filter(cat => cat.completed).length;
  
  const overallProgress = totalCards > 0 ? (reviewedCards / totalCards) * 100 : 0;

  // Get recent activity (last 7 days)
  const getRecentActivity = () => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    return flashcards.filter(card => {
      if (!card.lastReviewed) return false;
      return new Date(card.lastReviewed) > sevenDaysAgo;
    }).length;
  };

  const recentActivity = getRecentActivity();

  // Get next recommended category
  const getNextCategory = () => {
    const incompleteCategories = categories.filter(cat => !cat.completed);
    if (incompleteCategories.length === 0) return null;
    
    // Find category with lowest progress
    let lowestProgress = 100;
    let nextCategory = incompleteCategories[0];
    
    incompleteCategories.forEach(category => {
      const categoryCards = flashcards.filter(card => card.category === category.id);
      const categoryReviewed = categoryCards.filter(card => card.reviewCount > 0).length;
      const progress = categoryCards.length > 0 ? (categoryReviewed / categoryCards.length) * 100 : 0;
      
      if (progress < lowestProgress) {
        lowestProgress = progress;
        nextCategory = category;
      }
    });
    
    return nextCategory;
  };

  const nextCategory = getNextCategory();

  // Get learning streak (consecutive days)
  const getLearningStreak = () => {
    // Simplified streak calculation
    const today = new Date().toDateString();
    const todayCards = flashcards.filter(card => 
      card.lastReviewed && new Date(card.lastReviewed).toDateString() === today
    );
    
    return todayCards.length > 0 ? 1 : 0; // Simplified for demo
  };

  const learningStreak = getLearningStreak();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold mb-2">IHK Lernplattform</h1>
        <p className="text-muted-foreground">
          IT-Sicherheit und Datenschutz - Dein Weg zur erfolgreichen Abschlussprüfung
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gesamtfortschritt</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(overallProgress)}%</div>
            <Progress value={overallProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {reviewedCards} von {totalCards} Karten gelernt
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Kategorien</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCategories}/{categories.length}</div>
            <p className="text-xs text-muted-foreground">
              Abgeschlossen
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Markierte Karten</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{markedCards}</div>
            <p className="text-xs text-muted-foreground">
              Wichtige Begriffe
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lernstreak</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{learningStreak}</div>
            <p className="text-xs text-muted-foreground">
              Tage in Folge
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Start */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Schnellstart
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {nextCategory ? (
              <div>
                <h4 className="font-semibold mb-2">Empfohlene Kategorie:</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {nextCategory.title}
                </p>
                <Button 
                  onClick={() => onStartLearning(nextCategory.id)}
                  className="w-full"
                >
                  Jetzt lernen
                </Button>
              </div>
            ) : (
              <div className="text-center py-4">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                <p className="font-semibold">Glückwunsch!</p>
                <p className="text-sm text-muted-foreground">
                  Alle Kategorien abgeschlossen
                </p>
              </div>
            )}
            
            <div className="pt-2 border-t">
              <Button variant="outline" className="w-full">
                <Star className="h-4 w-4 mr-2" />
                Markierte Karten wiederholen
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Aktivität
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Letzte 7 Tage</span>
              <span className="font-semibold">{recentActivity} Karten</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">Heute gelernt</span>
              <span className="font-semibold">
                {flashcards.filter(card => {
                  if (!card.lastReviewed) return false;
                  return new Date(card.lastReviewed).toDateString() === new Date().toDateString();
                }).length} Karten
              </span>
            </div>

            <div className="pt-2 border-t">
              <div className="text-center">
                <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Regelmäßiges Lernen führt zum Erfolg!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Lerntipps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <h4 className="font-semibold mb-1">Regelmäßig lernen</h4>
              <p className="text-sm text-muted-foreground">
                Täglich 15-20 Minuten sind effektiver als lange Lernsessions
              </p>
            </div>
            
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <Star className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
              <h4 className="font-semibold mb-1">Schwierige Begriffe markieren</h4>
              <p className="text-sm text-muted-foreground">
                Markiere schwierige Karten für gezielte Wiederholung
              </p>
            </div>
            
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <h4 className="font-semibold mb-1">Fortschritt verfolgen</h4>
              <p className="text-sm text-muted-foreground">
                Beobachte deinen Lernfortschritt und feiere Erfolge
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;

