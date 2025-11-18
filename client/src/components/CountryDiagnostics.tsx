import WaterSupplyDotPlot from './WaterSupplyDotPlot';

export default function CountryDiagnostics() {
  return (
    <section className="py-20 bg-background" id="country-diagnostics">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Country Diagnostics: Subnational SMDW Coverage
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Explore how safely managed drinking water coverage varies across regions within countries, 
            showing the different components that contribute to overall access.
          </p>
        </div>

        {/* Water Supply Dot Plot Visualization */}
        <WaterSupplyDotPlot />
      </div>
    </section>
  );
}