import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Download, Users, Mail } from 'lucide-react';
import childWaterImage from '@assets/generated_images/Child_drinking_clean_water_52d98358.png';

export default function CallToAction() {
  const resources = [
    {
      icon: Download,
      title: 'Access the Full Dataset',
      description: 'Download comprehensive water access data for 135 countries',
      action: 'Download Data',
      color: 'text-chart-1 bg-chart-1/10'
    },
    {
      icon: Users,
      title: 'Join the Community',
      description: 'Connect with researchers, policymakers, and practitioners',
      action: 'Join Network',
      color: 'text-chart-3 bg-chart-3/10'
    },
    {
      icon: Mail,
      title: 'Get Updates',
      description: 'Stay informed about new research and policy developments',
      action: 'Subscribe',
      color: 'text-chart-5 bg-chart-5/10'
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden" id="call-to-action">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${childWaterImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Main Call to Action */}
        <div className="text-center text-white mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
            Every dataset brings us closer.
            <br />
            Every investment should count.
          </h2>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
            Join the global effort to achieve universal safely managed water access by 2030
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
              data-testid="button-explore-data"
            >
              Explore the Data
              <ExternalLink className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 font-semibold px-8"
              data-testid="button-learn-methodology"
            >
              Learn About Methodology
            </Button>
          </div>
        </div>

        {/* Resource Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <Card key={index} className="hover-elevate bg-white/10 border-white/20 backdrop-blur-sm">
              <CardContent className="p-6 text-white">
                <div className="text-center mb-6">
                  <div className={`inline-flex p-4 rounded-lg mb-4 bg-white/10`}>
                    <resource.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                  <p className="text-sm opacity-90 leading-relaxed">
                    {resource.description}
                  </p>
                </div>
                
                <Button 
                  variant="secondary" 
                  className="w-full bg-white/20 border-white/30 text-white hover:bg-white/30"
                  data-testid={`button-${resource.action.toLowerCase().replace(' ', '-')}`}
                >
                  {resource.action}
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Final Message */}
        <Card className="mt-16 bg-white/10 border-white/20 backdrop-blur-sm">
          <CardContent className="p-8 text-center text-white">
            <h3 className="text-2xl font-semibold mb-4">
              Together, We Can Achieve SDG 6.1
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              The path to universal safely managed water access is clear. 
              With better data, targeted investments, and collaborative action, 
              we can ensure that everyone has access to this fundamental human right.
            </p>
            <div className="text-sm opacity-75">
              Data analysis covers 135 low and middle-income countries • 
              65% of LMIC population • 
              Published in Science journal
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}