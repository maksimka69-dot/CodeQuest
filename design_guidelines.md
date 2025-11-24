# Design Guidelines: Programmer Simulator Game

## Design Approach
**Reference-Based Approach** drawing from modern coding games (CodeCombat, Human Resource Machine) and gamified developer tools. This creates an engaging, tech-themed gaming experience that balances playfulness with code aesthetics.

## Core Design Principles
1. **Gaming-First Interface**: Bold, energetic layouts with clear visual hierarchy
2. **Code Aesthetics**: Monospace fonts, terminal-inspired elements, syntax highlighting patterns
3. **Progressive Disclosure**: Guide users through complexity with clear visual states
4. **Instant Feedback**: Visual responses to all interactions

## Typography System

**Primary Font**: "JetBrains Mono" (monospace, code-focused)
**Secondary Font**: "Inter" or "Space Grotesk" (UI elements, headings)

**Hierarchy**:
- Hero/Game Title: text-6xl to text-8xl, font-black, tracking-tight
- Level Headers: text-4xl, font-bold
- Task Descriptions: text-xl, font-medium
- Code Editor: text-base, font-mono, leading-relaxed
- UI Labels: text-sm to text-base, font-semibold
- Status Text: text-xs, uppercase, tracking-wide

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Tight spacing: p-2, gap-2 (UI elements)
- Standard spacing: p-4, gap-4, m-4 (cards, sections)
- Generous spacing: p-8, gap-8 (major sections)
- Extra breathing room: py-12 to py-24 (section padding)

**Grid System**: 
- Main game area: 70/30 split (code editor / task panel)
- Mobile: single column stack
- Dashboard: 2-3 column grid for stats cards

## Component Library

### Navigation/Header
Top bar with:
- Logo/game title (left)
- Player stats bar: XP progress, level badge, currency counter (center-right)
- Menu toggle, settings icon (right)
- Fixed positioning with backdrop blur

### Game Canvas
**Code Editor Panel**:
- Full-height editor with line numbers
- Syntax highlighting visualization (structure only)
- Run/Submit buttons (large, prominent)
- Test results panel below editor
- Terminal-style output display

**Task Panel**:
- Task title with difficulty badge
- Story/context text in card
- Requirements checklist
- Timer display (large, countdown style)
- Hints button (collapsible section)

### Progress Components
**Level Up Modal**: Full-screen overlay celebrating achievements
**XP Bar**: Animated progress bar with level indicators
**Stats Dashboard**: Cards showing: Total XP, Problems Solved, Streak Days, Rank
**Achievement Badges**: Icon grid with locked/unlocked states

### Character/Avatar Section
- Pixel art or illustrated programmer character
- Visual progression (outfit/environment changes with levels)
- Animated idle states

### Task Cards (Selection Screen)
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card shows: difficulty, XP reward, completion status
- Lock/unlock visual states
- Hover lift effect (transform scale)

## Page Structures

### Landing/Start Screen
- Full-viewport hero with animated code snippets background
- Large game title with glitch or typing animation
- Character illustration
- "Start Coding" CTA (extra large button)
- Quick stats preview: "X challenges, Y players"

### Game Dashboard
- Sticky header with player stats
- Challenge selection grid
- Current streak indicator
- Daily challenge highlight card

### Active Game View
- Split layout: Editor (left 70%), Task info (right 30%)
- Collapsible panels for hints/documentation
- Bottom action bar: Run Code, Submit, Reset buttons
- Toast notifications for feedback

### Profile/Progress Page
- Hero section with character and total stats
- Achievement gallery grid
- XP history chart
- Skill tree visualization

## Images

**Hero Image**: YES - Large animated illustration of programmer workspace (desk, monitors, coffee, plants) with subtle animations (screen glow, typing effects)

**Character Illustrations**: Pixel art or modern flat illustration of programmer character in various states (thinking, celebrating, frustrated)

**Achievement Icons**: Custom icon set via Heroicons or Font Awesome for badges

**Background Textures**: Subtle code pattern overlays, grid patterns, circuit board motifs (use CSS patterns or subtle background images)

**Task Thumbnails**: Small icons representing task categories (algorithms, data structures, debugging)

## Interaction Patterns

**Button States**: 
- Default: rounded-lg, py-3 px-6, font-semibold
- Primary CTA: extra large (py-4 px-8)
- Secondary: outlined variant
- Icon buttons: rounded-full, p-3

**Cards**: 
- rounded-xl with subtle shadow
- Hover: lift with shadow increase
- Active tasks: pulsing border effect

**Modals/Overlays**: 
- Full-screen dimmed backdrop (backdrop-blur-sm)
- Centered modal with max-w-2xl
- Slide-up animation on mobile

**Code Editor**: 
- Line numbers in gutter
- Current line highlight
- Bracket matching indicators
- Error underlines for syntax issues

## Responsive Behavior

**Desktop (lg+)**: Split-screen editor/task layout
**Tablet (md)**: Stacked with tabbed interface (Editor/Task tabs)
**Mobile**: Full-screen editor with slide-out task drawer, sticky action buttons at bottom

**Key Breakpoints**:
- Mobile: Single column, full-width components
- Tablet: 2-column grids, compact stats bar
- Desktop: Full split-screen, expanded panels

## Accessibility

- High contrast for code syntax differentiation (structural, not color-based)
- Keyboard shortcuts for all game actions
- Focus indicators on all interactive elements
- ARIA labels for game state changes
- Screen reader announcements for XP gains/level ups

## Animation Budget (Minimal)

**Allow**:
- XP bar fill animation
- Level up celebration (one-time, impactful)
- Typing effect in hero section
- Subtle code background animation

**Avoid**:
- Continuous scrolling animations
- Distracting particle effects
- Auto-playing transitions