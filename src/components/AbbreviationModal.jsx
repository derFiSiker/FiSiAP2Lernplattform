import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, X } from 'lucide-react';

const AbbreviationModal = ({ abbreviation, isOpen, onClose, onNavigateToCard }) => {
  if (!abbreviation) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Begriffserklärung
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-center">
            <Badge variant="outline" className="text-lg px-3 py-1 mb-2">
              {abbreviation.abbr}
            </Badge>
            <h3 className="text-xl font-semibold text-primary">
              {abbreviation.full}
            </h3>
          </div>
          
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm leading-relaxed">
              {abbreviation.explanation}
            </p>
          </div>
          
          <div className="flex gap-2 pt-2">
            <Button 
              onClick={() => onNavigateToCard(abbreviation.abbr)}
              className="flex-1"
              size="sm"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Lernkarte anzeigen
            </Button>
            <Button 
              onClick={onClose}
              variant="outline"
              size="sm"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AbbreviationModal;

