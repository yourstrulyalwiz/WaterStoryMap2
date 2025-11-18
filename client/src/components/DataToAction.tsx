import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Globe, Droplet, TrendingUp, Users } from 'lucide-react';

export default function DataToAction() {
  const initiatives = [
    {
      icon: Globe,
      title: 'Global Challenge Program for Water',
      description: 'Coordinating international efforts for universal water access',
      status: 'Active',
      color: 'text-chart-1 bg-chart-1/10'
    },
    {
      icon: Droplet,
      title: 'New Water Strategy',
      description: 'Comprehensive approach to sustainable water management',
      status: 'Launched',
      color: 'text-chart-3 bg-chart-3/10'
    },
    {
      icon: Users,
      title: 'Regional MPAs including WASH',
      description: 'Multi-stakeholder partnerships for water, sanitation, and hygiene',
      status: 'Expanding',
      color: 'text-chart-5 bg-chart-5/10'
    }
  ];

  const impacts = [
    { metric: '$2.3B', label: 'Committed funding', trend: '+15%' },
    { metric: '45M', label: 'People reached', trend: '+28%' },
    { metric: '78', label: 'Countries engaged', trend: '+12%' },
    { metric: '150+', label: 'Projects launched', trend: '+35%' }
  ];

  return (
    <section className="py-24 bg-background" id="data-to-action">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            From Data to Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            This data comes at the right time. Data-driven insights mean every dollar 
            can accelerate progress where it's needed most.
          </p>
        </div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {impacts.map((impact, index) => (
            <Card key={index} className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="text-2xl md:text-3xl font-mono font-bold text-primary mb-1">
                  {impact.metric}
                </div>
                <div className="text-sm text-muted-foreground mb-2">{impact.label}</div>
                <Badge variant="secondary" className="text-xs text-chart-3 bg-chart-3/10">
                  {impact.trend}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* World Bank Initiatives */}
        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-center mb-8">Key Initiatives</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {initiatives.map((initiative, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-initiative-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className={`p-3 rounded-lg ${initiative.color}`}>
                      <initiative.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-base leading-tight">{initiative.title}</h4>
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {initiative.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {initiative.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="mt-16 bg-primary/5 border-primary/20">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Ready for Implementation</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  The comprehensive analysis of 135 countries provides the foundation for 
                  targeted, evidence-based interventions. Partner with us to accelerate 
                  progress toward universal safely managed water access.
                </p>
                <div className="space-x-4">
                  <Button data-testid="button-partnership">
                    Explore Partnership Opportunities
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" data-testid="button-data-access">
                    Access the Data
                  </Button>
                </div>
              </div>
              
              <div className="text-center lg:text-right">
                <div className="text-4xl font-mono font-bold text-primary mb-2">2030</div>
                <div className="text-lg font-semibold mb-1">SDG 6.1 Target Year</div>
                <div className="text-sm text-muted-foreground">
                  Universal access to safely managed drinking water
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}