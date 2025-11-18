import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Menu, X, ChevronUp } from 'lucide-react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const sections = [
    { id: 'hero', label: 'Introduction' },
    { id: 'study-introduction', label: 'Study Findings' },
    { id: 'problem-statement', label: 'The Challenge' },
    { id: 'global-data-coverage', label: 'Data Coverage' },
    { id: 'smdw-criteria', label: 'SMDW Framework' },
    { id: 'regional-focus', label: 'Regional Analysis' },
    { id: 'policy-implications', label: 'Policy Solutions' },
    { id: 'data-to-action', label: 'Implementation' },
    { id: 'beyond-water', label: 'Integrated WASH' },
    { id: 'call-to-action', label: 'Take Action' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(Math.min(progress, 100));

      // Show back to top button
      setShowBackToTop(scrollTop > 500);

      // Update active section
      const sectionElements = sections.map(section => 
        document.getElementById(section.id)
      ).filter(Boolean);

      const currentSection = sectionElements.find(element => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom > 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = sectionId === 'hero' ? 0 : 80;
      const top = element.offsetTop - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Sticky Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Title */}
            <div className="flex items-center space-x-3">
              <h1 className="text-lg font-semibold truncate">Universal Water Access</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => scrollToSection(section.id)}
                  className="text-sm px-3"
                  data-testid={`nav-${section.id}`}
                >
                  {section.label}
                </Button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
            <div 
              className="h-full bg-primary transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <Card className="lg:hidden mx-4 mt-2 border-border">
            <CardContent className="p-4">
              <div className="space-y-2">
                {sections.map((section) => (
                  <Button
                    key={section.id}
                    variant={activeSection === section.id ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => scrollToSection(section.id)}
                    data-testid={`mobile-nav-${section.id}`}
                  >
                    {section.label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </nav>

      {/* Back to Top Button */}
      {showBackToTop && (
        <Button
          size="icon"
          className="fixed bottom-6 right-6 z-40 rounded-full shadow-lg"
          onClick={scrollToTop}
          data-testid="button-back-to-top"
        >
          <ChevronUp className="h-5 w-5" />
        </Button>
      )}

      {/* Progress Indicator (Desktop) */}
      <div className="hidden xl:block fixed left-6 top-1/2 transform -translate-y-1/2 z-40">
        <div className="space-y-3">
          {sections.map((section, index) => (
            <div key={section.id} className="relative group">
              <Button
                size="icon"
                variant={activeSection === section.id ? 'secondary' : 'ghost'}
                className="w-3 h-3 rounded-full p-0 hover:w-4 hover:h-4 transition-all duration-200"
                onClick={() => scrollToSection(section.id)}
                data-testid={`progress-${section.id}`}
              />
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <div className="bg-foreground text-background px-2 py-1 rounded text-xs whitespace-nowrap">
                  {section.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}