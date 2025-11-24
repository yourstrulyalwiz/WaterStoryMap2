
export default function StudyIntroduction() {
  return (
    <section className="pt-12 pb-24 bg-muted/10 text-center" id="study-introduction">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-serif text-lg text-muted-foreground">
              By: George Joseph, Yi Rong Hoo, Qiao Wang, Esther Greenwood and Rick Johnston
            </p>
          </div>
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">New Science Study on Safely Managed Water</h2>
          </div>

          <div className="text-lg text-muted-foreground leading-relaxed space-y-6 mb-8">
            <p>
              A new <a href="https://www.science.org/doi/10.1126/science.adh9578" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">study</a> published in <strong className="text-foreground italic">Science</strong> estimates that as many as <strong className="text-foreground">4.4 billion people</strong>, over half the world's population, lack access to safely managed drinking water, nearly double the 2024 figures reported by the <a href="https://washdata.org/reports/jmp-2025-wash-households" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Joint Monitoring Programme (JMP)</a>.
            </p>
            <p className="text-center">
              The study also provides <strong className="text-foreground">subnational data for 135 countries</strong>, offering WASH practitioners and development partners a sharper lens to design more targeted and effective interventions to close persistent coverage gaps for safe water.
            </p>
          </div>

          {/* Key Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="bg-chart-4/10 p-6 rounded-lg mb-4">
                <div className="font-serif font-bold text-chart-4 mb-2 text-[38px]">4.4 billion</div>
                <div className="text-sm font-semibold text-foreground">Science Study Estimate</div>
                <div className="text-xs text-muted-foreground">People lacking safely managed water</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-chart-1/10 p-6 rounded-lg mb-4">
                <div className="font-serif font-bold text-chart-1 mb-2 text-[38px]">2.1 billion</div>
                <div className="text-sm font-semibold text-foreground">JMP 2024 Figures</div>
                <div className="text-xs text-muted-foreground">Official monitoring estimate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}