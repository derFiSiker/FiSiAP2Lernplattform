import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, Target, Clock, Star } from 'lucide-react';
import { categories, getCardsByCategory } from '../data/flashcards';

const Statistics = ({ flashcards }) => {
  // Prepare data for category progress chart
  const categoryData = categories.map(category => {
    const categoryCards = getCardsByCategory(category.id);
    const reviewedCards = categoryCards.filter(card => card.reviewCount > 0);
    const progress = categoryCards.length > 0 ? (reviewedCards.length / categoryCards.length) * 100 : 0;
    
    return {
      name: category.title.split(' ').slice(0, 3).join(' '), // Shorten names
      progress: Math.round(progress),
      total: categoryCards.length,
      reviewed: reviewedCards.length
    };
  });

  // Prepare data for difficulty distribution
  const difficultyData = [1, 2, 3, 4, 5].map(level => ({
    difficulty: `Level ${level}`,
    count: flashcards.filter(card => card.difficulty === level).length
  }));

  // Colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  // Calculate statistics
  const totalCards = flashcards.length;
  const reviewedCards = flashcards.filter(card => card.reviewCount > 0).length;
  const markedCards = flashcards.filter(card => card.isMarked).length;
  const averageDifficulty = flashcards.reduce((sum, card) => sum + card.difficulty, 0) / totalCards;

  // Get learning activity for last 7 days
  const getLearningActivity = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();
      
      const cardsReviewed = flashcards.filter(card => {
        if (!card.lastReviewed) return false;
        return new Date(card.lastReviewed).toDateString() === dateString;
      }).length;
      
      days.push({
        day: date.toLocaleDateString('de-DE', { weekday: 'short' }),
        cards: cardsReviewed
      });
    }
    return days;
  };

  const activityData = getLearningActivity();

  return (
    <div className="space-y-6">
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold mb-2">Lernstatistiken</h2>
        <p className="text-muted-foreground">
          Verfolge deinen Fortschritt und erkenne Lernmuster
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gesamtfortschritt</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((reviewedCards / totalCards) * 100)}%
            </div>
            <Progress value={(reviewedCards / totalCards) * 100} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {reviewedCards} von {totalCards} Karten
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
              {Math.round((markedCards / totalCards) * 100)}% aller Karten
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ø Schwierigkeit</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageDifficulty.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              von 5.0 Punkten
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wiederholungen</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {flashcards.reduce((sum, card) => sum + card.reviewCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Gesamt durchgeführt
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Category Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Fortschritt nach Kategorien</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    `${value}%`, 
                    'Fortschritt'
                  ]}
                  labelFormatter={(label) => `Kategorie: ${label}`}
                />
                <Bar dataKey="progress" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Difficulty Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Schwierigkeitsverteilung</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={difficultyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Learning Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Lernaktivität (Letzte 7 Tage)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip 
                formatter={(value) => [`${value} Karten`, 'Gelernt']}
              />
              <Bar dataKey="cards" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Detaillierte Kategorieübersicht</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categories.map((category) => {
              const categoryCards = getCardsByCategory(category.id);
              const reviewedCards = categoryCards.filter(card => card.reviewCount > 0);
              const markedCards = categoryCards.filter(card => card.isMarked);
              const progress = categoryCards.length > 0 ? (reviewedCards.length / categoryCards.length) * 100 : 0;
              
              return (
                <div key={category.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{category.title}</h4>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} className="mb-2" />
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Gesamt: </span>
                      <span className="font-medium">{categoryCards.length}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Gelernt: </span>
                      <span className="font-medium text-blue-600">{reviewedCards.length}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Markiert: </span>
                      <span className="font-medium text-yellow-600">{markedCards.length}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Statistics;

