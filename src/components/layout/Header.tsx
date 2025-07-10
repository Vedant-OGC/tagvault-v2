import { useState } from 'react';
import { Search, Menu, X, Upload } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onOpenSubmissionModal: () => void;
  onSearchChange: (value: string) => void;
  searchValue: string;
}

export const Header = ({ onOpenSubmissionModal, onSearchChange, searchValue }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-card border-0 border-b">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 relative">
            <img 
              src="/lovable-uploads/29a791e1-d63e-473a-aa78-d0c08fe10a79.png" 
              alt="TagVault Logo" 
              className="w-full h-full object-contain filter drop-shadow-lg animate-float"
            />
          </div>
          <h1 className="text-2xl font-bold gradient-text hidden sm:block">
            TagVault
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Search Bar */}
          <div className={`relative transition-all duration-300 ${isSearchExpanded ? 'w-80' : 'w-64'}`}>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search tags..."
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchExpanded(true)}
              onBlur={() => setIsSearchExpanded(false)}
              className="w-full pl-10 pr-4 py-2 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
            />
          </div>

          {/* Submit Server Button */}
          <Button 
            onClick={onOpenSubmissionModal}
            className="bg-gradient-primary hover:opacity-90 border-0 rounded-lg px-6 py-2 font-medium transition-all duration-300 hover-glow"
          >
            <Upload className="w-4 h-4 mr-2" />
            Submit Server
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 glass-button rounded-lg"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-card border-t border-border/20 animate-fade-in-up">
          <div className="container mx-auto px-6 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search tags..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            
            {/* Mobile Submit Button */}
            <Button 
              onClick={() => {
                onOpenSubmissionModal();
                setIsMenuOpen(false);
              }}
              className="w-full bg-gradient-primary hover:opacity-90 border-0 rounded-lg px-6 py-2 font-medium"
            >
              <Upload className="w-4 h-4 mr-2" />
              Submit Server
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};