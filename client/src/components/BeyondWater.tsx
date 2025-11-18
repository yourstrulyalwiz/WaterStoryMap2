import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Droplet, Recycle, Sparkles, ArrowRight, Target } from 'lucide-react';

export default function BeyondWater() {
  const washComponents = [
    {
      icon: Droplet,
      title: 'Water',
      description: 'Safely managed drinking water services',
      progress: 71,
      color: 'text-chart-1 bg-chart-1/10'
    },
    {
      icon: Recycle,
      title: 'Sanitation', 
      description: 'Safely managed sanitation services',
      progress: 54,
      color: 'text-chart-2 bg-chart-2/10'
    },
    {
      icon: Sparkles,
      title: 'Hygiene',
      description: 'Basic hygiene facilities and practices',
      progress: 71,
      color: 'text-chart-3 bg-chart-3/10'
    }
  ];

  const benefits = [
    'Integrated data collection and analysis',
    'Coordinated investment planning',
    'Holistic policy development',
    'Accelerated progress toward SDG 6'
  ];

  return (
    <section className="py-24 bg-muted/20" id="beyond-water">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Beyond Water: Sanitation & Hygiene
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The same data-driven approach can extend to sanitation and hygiene. 
            An integrated intelligence platform for SDG 6 could help countries achieve 
            universal access with smarter, more targeted investments.
          </p>
        </div>

        {/* WASH Components */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {washComponents.map((component, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-wash-${index}`}>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className={`inline-flex p-4 rounded-lg mb-4 ${component.color}`}>
                    <component.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{component.title}</h3>
                  <p className="text-sm text-muted-foreground">{component.description}</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Global Coverage</span>
                    <span className="text-sm font-mono font-bold">{component.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${component.progress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Integration Concept */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <Card className="hover-elevate">
            <CardContent className="p-8">
              <Target className="h-12 w-12 text-primary mb-6" />
              <h3 className="text-xl font-semibold mb-4">Integrated Intelligence Platform</h3>
              <p className="text-muted-foreground mb-6">
                A comprehensive platform combining water, sanitation, and hygiene data 
                to provide holistic insights for SDG 6 achievement.
              </p>
              
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <ArrowRight className="h-4 w-4 text-chart-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">The Opportunity</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                While water access has received significant attention, sanitation and hygiene 
                lag behind. An integrated approach could:
              </p>
              <ul className="space-y-2 pl-6">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Identify synergies between WASH investments</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Optimize resource allocation across all three pillars</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Accelerate progress toward comprehensive SDG 6</span>
                </li>
              </ul>
            </div>

            <Card className="bg-chart-3/10 border-chart-3/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-chart-3">2.6B</div>
                    <div className="text-sm text-muted-foreground">People lacking basic sanitation</div>
                  </div>
                  <div>
                    <div className="text-2xl font-mono font-bold text-chart-4">2.0B</div>
                    <div className="text-sm text-muted-foreground">People lacking basic hygiene</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <Card className="bg-primary/5 border-primary/20 text-center">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-4">
              Ready to Expand the Platform?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join us in developing a comprehensive WASH intelligence platform that can 
              accelerate progress toward universal access across all three pillars of SDG 6.
            </p>
            <Button size="lg" data-testid="button-platform-interest">
              Express Interest in Platform Development
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}