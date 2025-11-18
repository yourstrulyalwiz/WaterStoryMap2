import { Card, CardContent } from '@/components/ui/card';
import { Droplets, Clock, Home, Shield } from 'lucide-react';

export default function SMDWCriteria() {
  const criteria = [
    {
      icon: Droplets,
      title: 'Improved Source',
      description: 'Modern infrastructure',
      details: 'Protected wells, piped water systems, and other improved water sources that are designed to protect against contamination.',
      color: 'text-chart-1 bg-chart-1/10'
    },
    {
      icon: Clock,
      title: 'Reliability',
      description: 'Available when needed',
      details: 'Water source is available for at least 12 hours per day and at least 4 days per week.',
      color: 'text-chart-2 bg-chart-2/10'
    },
    {
      icon: Home,
      title: 'On-premises Access',
      description: 'Water at home',
      details: 'Water source is accessible on premises, in the dwelling, plot or yard.',
      color: 'text-chart-3 bg-chart-3/10'
    },
    {
      icon: Shield,
      title: 'Microbial Safety',
      description: 'Free from contamination',
      details: 'Water is free from fecal and priority chemical contamination at the point of use.',
      color: 'text-chart-4 bg-chart-4/10'
    }
  ];

  return (
    <section className="py-24 bg-muted/20" id="smdw-criteria">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            A New Lens on Safely Managed Drinking Water (SMDW)
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Safe water isn't just about pipes. It has four essential components that must work together 
            to ensure universal access to safely managed drinking water.
          </p>
        </div>

        {/* Criteria Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {criteria.map((criterion, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-criteria-${index}`}>
              <CardContent className="p-6 text-center space-y-4">
                <div className={`inline-flex p-4 rounded-lg ${criterion.color}`}>
                  <criterion.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-semibold">{criterion.title}</h3>
                <p className="text-sm font-medium text-primary">{criterion.description}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {criterion.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Note */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-lg font-semibold mb-2">Complete Coverage Requires All Four</h3>
            <p className="text-muted-foreground">
              A water source is considered "safely managed" only when it meets ALL four criteria. 
              Missing just one component means the water access is not safely managed.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}