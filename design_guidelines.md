# StoryMap Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from ArcGIS StoryMaps and National Geographic interactive features, emphasizing data storytelling with immersive visuals and seamless narrative flow.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Deep water blue: 210 85% 25% (headers, interactive elements)
- Light water blue: 210 60% 85% (backgrounds, subtle accents)
- Clean white: 0 0% 98% (content backgrounds)

**Accent Colors:**
- Earth tone: 25 45% 35% (Africa-focused elements)
- Success green: 150 70% 40% (positive data indicators)
- Warning amber: 35 80% 50% (challenge indicators)

**Gradients:**
- Hero section: Vertical gradient from deep water blue to lighter blue
- Section transitions: Subtle blue-to-white gradients
- Map overlays: Semi-transparent blue gradients

### Typography
- **Primary**: Inter via Google Fonts (clean, highly readable for data)
- **Display**: Merriweather for section headers (adds editorial gravitas)
- **Data**: JetBrains Mono for statistics and numbers

### Layout System
**Spacing**: Tailwind units of 4, 8, 16, and 24 for consistent rhythm
- Section padding: py-24
- Component spacing: gap-8, gap-16
- Text spacing: space-y-4

### Component Library
**Core Components:**
- Fullscreen hero with animated statistics overlay
- Sticky navigation with section progress indicator
- Interactive map containers with zoom controls
- Data visualization cards with hover states
- Photo galleries with lightbox functionality
- Country diagnostic panels with comparative charts
- Call-to-action sections with external link styling

## Section Structure (11 Sections)
1. **Hero Section**: Large background image with animated water access statistics
2. **Problem Statement**: Split layout with data visualization
3. **Four Criteria Overview**: Grid-based component breakdown
4. **Global Coverage Map**: Interactive world map with country data
5. **Regional Focus**: Africa-specific data and imagery
6. **DRC Case Study**: Detailed country diagnostic
7. **Lesotho Case Study**: Comparative country analysis  
8. **Infrastructure Challenges**: Photo-heavy section with solutions
9. **Policy Implications**: Text-focused with supporting graphics
10. **Data Methodology**: Technical section with clean typography
11. **Call to Action**: Resource links and next steps

## Images
**Hero Image**: Large panoramic image of water infrastructure in an African setting (approximately 100vh height)

**Section Images**: 
- Piped water systems in rural Africa communities
- Water collection points and community access
- Infrastructure development projects
- Children and families accessing clean water
- Technical water treatment facilities
- Before/after infrastructure comparisons

**Placement**: Each major section should include relevant imagery, either as full-width backgrounds or side-by-side with content in 60/40 or 70/30 splits.

## Interactions & Animations
- **Minimal approach**: Subtle fade-ins on scroll
- **Map interactions**: Smooth zoom and pan with country hover states  
- **Data reveals**: Progressive disclosure of statistics as sections come into view
- **Photo galleries**: Simple lightbox overlays

## Navigation
- Sticky header with section jump links
- Smooth scroll behavior between sections
- Progress indicator showing completion through the story
- Mobile-friendly hamburger menu

This design emphasizes the serious, educational nature of water access issues while maintaining visual engagement through strategic use of blue water tones, clean typography, and compelling imagery from the field.