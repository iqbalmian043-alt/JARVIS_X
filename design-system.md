JARVIS_X Design System
Offline Personal AI Operating System
1. Brand Identity
Mission
To create the world's most intelligent, secure, and elegant offline AI operating system that empowers users with superhuman capabilities while maintaining absolute privacy and control.

Vision
To become the standard for personal AI operating systems, where technology seamlessly integrates with human cognition through intuitive, beautiful, and intelligent interfaces.

Core Principles
Principle	Description
Intelligence	Every interaction should feel smart, predictive, and adaptive
Privacy	Offline-first architecture ensuring complete data sovereignty
Elegance	Hollywood-inspired luxury with minimal, futuristic aesthetics
Performance	Instantaneous responses with zero perceptible latency
Accessibility	Universal design that works for everyone, everywhere
Brand Personality
Sophisticated – Premium, refined, and mature

Intelligent – Smart, predictive, and aware

Futuristic – Ahead of its time, innovative

Mysterious – Depth and intrigue with dark, immersive aesthetics

Powerful – Capable, confident, and reliable

Design Philosophy
"Intelligent Minimalism"

Every pixel serves a purpose. The interface should disappear, leaving only the user and their AI. Glassmorphism creates depth without clutter. Neon accents guide attention. Dark backgrounds reduce eye strain and create immersion.

Key Principles:

Clarity over decoration – Function first, form follows

Depth through glass – Layering creates hierarchy without visual noise

Motion with meaning – Animations should communicate, not distract

Darkness as canvas – The void makes light meaningful

Premium simplicity – Luxury through restraint

Logo Rules
Primary Logo:

Font: Orbitron 700

Gradient: #00E5FF to #7FE8FF

_X suffix in #00E5FF

Minimum size: 32px height

Maximum size: 120px height

Logo Usage:

Always use on dark backgrounds

Never stretch or distort

Maintain 1.5x width:height ratio minimum

Keep clear space of 2x logo height around

Do Not:

Recolor the gradient

Use on light backgrounds (unless white version)

Add effects or shadows to the logo

Rotate or tilt

2. Color System
Color Palette
Primary Colors
Name	Hex	RGB	Usage
Background	#050A14	(5,10,20)	Main background
Panel	#0A1220	(10,18,32)	Cards, containers
Surface	#0F1A2E	(15,26,46)	Hover states, elevated
Accent Colors
Name	Hex	RGB	Usage
Primary Accent	#00E5FF	(0,229,255)	Buttons, links, focus
Glow	#7FE8FF	(127,232,255)	Effects, highlights
Accent Dark	#0088CC	(0,136,204)	Pressed states
Status Colors
Name	Hex	RGB	Usage
Success	#00FF99	(0,255,153)	Success states, verified
Warning	#FFB800	(255,184,0)	Warnings, pending
Danger	#FF4C4C	(255,76,76)	Errors, deletions
Info	#4DABF7	(77,171,247)	Information, tips
Text Colors
Name	Hex	RGB	Usage
Primary Text	#EAF6FF	(234,246,255)	Main content
Secondary Text	#8EBBC6	(142,187,198)	Supporting text
Muted	#4D6A75	(77,106,117)	Placeholders, disabled
Accent Text	#00E5FF	(0,229,255)	Links, highlights
Border Colors
Name	Hex	RGB	Usage
Border Default	rgba(127,232,255,0.08)	-	Default borders
Border Hover	rgba(127,232,255,0.2)	-	Interactive borders
Border Focus	rgba(0,229,255,0.4)	-	Focus states
CSS Variables
css
:root {
  /* Background */
  --color-bg: #050A14;
  --color-panel: #0A1220;
  --color-surface: #0F1A2E;
  
  /* Accent */
  --color-accent: #00E5FF;
  --color-glow: #7FE8FF;
  --color-accent-dark: #0088CC;
  
  /* Status */
  --color-success: #00FF99;
  --color-warning: #FFB800;
  --color-danger: #FF4C4C;
  --color-info: #4DABF7;
  
  /* Text */
  --text-primary: #EAF6FF;
  --text-secondary: #8EBBC6;
  --text-muted: #4D6A75;
  --text-accent: #00E5FF;
  
  /* Glass */
  --glass-bg: rgba(10, 18, 32, 0.55);
  --glass-border: rgba(127, 232, 255, 0.12);
  --glass-blur: 18px;
  
  /* Shadows */
  --shadow-card: 0 30px 80px rgba(0, 0, 0, 0.8);
  --shadow-glow: 0 0 40px rgba(0, 229, 255, 0.15);
  --shadow-hover: 0 40px 100px rgba(0, 0, 0, 0.9);
  
  /* Typography */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'Orbitron', monospace;
}
Contrast Rules
Primary Text on Background: 16:1 (AAA)

Secondary Text on Panel: 8:1 (AAA)

Accent on Background: 7:1 (AA+)

Muted on Panel: 4.5:1 (AA)

3. Typography
Font Families
Font	Usage	Weight	Fallback
Orbitron	Headings, Display, Logo	400-900	monospace
Inter	Body, UI, Labels	400-700	-apple-system, sans-serif
Font Scale
Level	Size	Weight	Line Height	Letter Spacing
Display 1	72px	800	1.1	-0.02em
Display 2	60px	800	1.1	-0.015em
Heading 1	48px	700	1.2	-0.01em
Heading 2	36px	700	1.25	0
Heading 3	28px	600	1.3	0
Heading 4	24px	600	1.35	0
Body Large	18px	400	1.6	0
Body	16px	400	1.6	0
Body Small	14px	400	1.5	0
Label	13px	600	1.4	0.03em
Caption	12px	500	1.4	0.05em
Tiny	10px	600	1.3	0.08em
Responsive Typography
css
/* Desktop (1200px+) */
h1 { font-size: 48px; }

/* Laptop (992px-1199px) */
@media (max-width: 1199px) {
  h1 { font-size: 40px; }
}

/* Tablet (768px-991px) */
@media (max-width: 991px) {
  h1 { font-size: 34px; }
}

/* Mobile (576px-767px) */
@media (max-width: 767px) {
  h1 { font-size: 28px; }
}

/* Small Mobile (<576px) */
@media (max-width: 575px) {
  h1 { font-size: 24px; }
}
Typography Examples
html
<!-- Heading -->
<h1 class="display-1">Welcome to JARVIS_X</h1>

<!-- Body Text -->
<p class="body-large">Your personal AI assistant, powered by offline intelligence.</p>

<!-- Label -->
<label class="label">Email Address</label>

<!-- Caption -->
<span class="caption">Password must be at least 8 characters</span>

<!-- Orbitron Display -->
<div class="brand">JARVIS<span>_X</span></div>
CSS Variables
css
:root {
  --font-size-display-1: 72px;
  --font-size-display-2: 60px;
  --font-size-h1: 48px;
  --font-size-h2: 36px;
  --font-size-h3: 28px;
  --font-size-h4: 24px;
  --font-size-body-large: 18px;
  --font-size-body: 16px;
  --font-size-body-small: 14px;
  --font-size-label: 13px;
  --font-size-caption: 12px;
  --font-size-tiny: 10px;
}
4. Spacing System
4px Grid Base
Name	Value	Usage
Space 1	4px	Micro spacing
Space 2	8px	Compact spacing
Space 3	12px	Small gaps
Space 4	16px	Standard gaps
Space 5	20px	Medium gaps
Space 6	24px	Large gaps
Space 7	32px	Section spacing
Space 8	40px	Major sections
Space 9	48px	Page spacing
Space 10	64px	Hero spacing
Space 11	80px	Giant spacing
Space 12	120px	Massive spacing
CSS Variables
css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 32px;
  --space-8: 40px;
  --space-9: 48px;
  --space-10: 64px;
  --space-11: 80px;
  --space-12: 120px;
}
Component Spacing
Component	Padding	Margin	Gap
Card	24-32px	16-24px	16px
Button	12-16px vertical, 24-32px horizontal	8px	-
Input	12-16px	8px	-
Form	-	16-24px	16-24px
Section	-	48-64px	-
Container	20-32px	auto	-
Responsive Spacing
css
/* Mobile */
.card { padding: 16px 12px; }

/* Tablet */
@media (min-width: 768px) {
  .card { padding: 24px 20px; }
}

/* Desktop */
@media (min-width: 1024px) {
  .card { padding: 32px 28px; }
}
5. Layout System
Container System
Container	Max Width	Padding
Small	640px	16px
Medium	768px	20px
Large	1024px	24px
XL	1200px	32px
Full	100%	24-40px
Grid System
12-Column Grid:

css
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-4);
}

/* Responsive */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(6, 1fr);
    gap: var(--space-3);
  }
}

@media (max-width: 480px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-2);
  }
}
Breakpoints
Breakpoint	Width	Description
xs	< 576px	Small Mobile
sm	576px - 767px	Mobile
md	768px - 991px	Tablet
lg	992px - 1199px	Laptop
xl	1200px - 1439px	Desktop
xxl	≥ 1440px	Large Desktop
CSS Variables
css
:root {
  --breakpoint-xs: 575px;
  --breakpoint-sm: 576px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 992px;
  --breakpoint-xl: 1200px;
  --breakpoint-xxl: 1440px;
  
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1200px;
}
6. Border Radius
Radius Scale
Name	Value	Usage
None	0	Sharp edges
Small	4px	Small elements
Medium	8px	Inputs, buttons
Large	12px	Cards, panels
XL	16px	Large cards
XXL	24px	Modals
Pill	9999px	Buttons, tags
Circle	50%	Avatars, orbs
CSS Variables
css
:root {
  --radius-none: 0;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-xxl: 24px;
  --radius-pill: 9999px;
  --radius-circle: 50%;
}
Usage Examples
css
/* Card */
.card {
  border-radius: var(--radius-xl);
}

/* Button */
.btn {
  border-radius: var(--radius-pill);
}

/* Avatar */
.avatar {
  border-radius: var(--radius-circle);
}

/* Input */
.input {
  border-radius: var(--radius-lg);
}
7. Shadows
Shadow System
Name	Value	Usage
None	none	Flat elements
Soft	0 2px 8px rgba(0,0,0,0.3)	Subtle elevation
Medium	0 8px 24px rgba(0,0,0,0.5)	Standard elevation
Large	0 30px 80px rgba(0,0,0,0.8)	Cards, modals
Glass	0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(0,229,255,0.05)	Glassmorphism
Floating	0 40px 100px rgba(0,0,0,0.9)	Hover states
Glow	0 0 40px rgba(0,229,255,0.15)	Accent glow
CSS Variables
css
:root {
  --shadow-none: none;
  --shadow-soft: 0 2px 8px rgba(0, 0, 0, 0.3);
  --shadow-medium: 0 8px 24px rgba(0, 0, 0, 0.5);
  --shadow-large: 0 30px 80px rgba(0, 0, 0, 0.8);
  --shadow-glass: 0 30px 80px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(0, 229, 255, 0.05);
  --shadow-floating: 0 40px 100px rgba(0, 0, 0, 0.9);
  --shadow-glow: 0 0 40px rgba(0, 229, 255, 0.15);
}
8. Glow Effects
Glow System
Name	Value	Usage
Primary Glow	0 0 40px rgba(0,229,255,0.2)	Accent elements
Strong Glow	0 0 60px rgba(0,229,255,0.3)	Orbs, primary buttons
Soft Glow	0 0 20px rgba(127,232,255,0.1)	Subtle highlights
Orb Glow	0 0 80px rgba(0,229,255,0.2)	AI Orb
Button Glow	0 8px 40px rgba(0,229,255,0.35)	Hover states
Card Glow	0 0 50px rgba(0,229,255,0.06)	Glass cards
CSS Implementation
css
.glow-primary {
  box-shadow: 0 0 40px rgba(0, 229, 255, 0.2);
}

.glow-orb {
  box-shadow: 0 0 80px rgba(0, 229, 255, 0.2);
}

.glow-button:hover {
  box-shadow: 0 8px 40px rgba(0, 229, 255, 0.35);
}
9. Glassmorphism
Rules
Glass Card Structure:

css
.glass {
  background: rgba(10, 18, 32, 0.55);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border: 1px solid rgba(127, 232, 255, 0.12);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8), 
              0 0 0 1px rgba(0, 229, 255, 0.04);
  border-radius: 48px;
}
Glass Variations
Variation	Background	Blur	Border
Light Glass	rgba(255,255,255,0.03)	12px	rgba(127,232,255,0.06)
Standard Glass	rgba(10,18,32,0.55)	18px	rgba(127,232,255,0.12)
Heavy Glass	rgba(10,18,32,0.75)	24px	rgba(127,232,255,0.2)
CSS Variables
css
:root {
  --glass-bg: rgba(10, 18, 32, 0.55);
  --glass-blur: 18px;
  --glass-border: rgba(127, 232, 255, 0.12);
  --glass-shadow: 0 30px 80px rgba(0, 0, 0, 0.8);
}
10. Buttons
Button Types
Primary Button
css
.btn-primary {
  padding: 16px 32px;
  background: linear-gradient(135deg, #00E5FF, #0077AA);
  border: none;
  border-radius: 40px;
  color: #050A14;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 229, 255, 0.15);
}

.btn-primary:hover:not(:disabled) {
  transform: scale(1.02);
  box-shadow: 0 8px 40px rgba(0, 229, 255, 0.35);
}

.btn-primary:active:not(:disabled) {
  transform: scale(0.97);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
Secondary Button
css
.btn-secondary {
  padding: 14px 28px;
  background: rgba(255, 255, 255, 0.03);
  border: 1.5px solid rgba(127, 232, 255, 0.15);
  border-radius: 40px;
  color: #EAF6FF;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(4px);
}

.btn-secondary:hover {
  border-color: rgba(127, 232, 255, 0.3);
  background: rgba(255, 255, 255, 0.06);
  transform: translateY(-2px);
}
Ghost Button
css
.btn-ghost {
  padding: 12px 24px;
  background: transparent;
  border: none;
  color: #8EBBC6;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  color: #00E5FF;
  text-shadow: 0 0 20px rgba(0, 229, 255, 0.1);
}
Danger Button
css
.btn-danger {
  background: linear-gradient(135deg, #FF4C4C, #CC0000);
  box-shadow: 0 4px 20px rgba(255, 76, 76, 0.15);
}

.btn-danger:hover {
  box-shadow: 0 8px 40px rgba(255, 76, 76, 0.35);
}
Loading Button
css
.btn-loading {
  position: relative;
  color: transparent;
}

.btn-loading::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(5, 10, 20, 0.1);
  border-top-color: #050A14;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
Button Sizes
Size	Padding	Font Size
Small	8px 16px	13px
Medium	12px 24px	15px
Large	16px 32px	17px
XL	20px 40px	19px
11. Inputs
Input Types
Text Input
css
.input {
  width: 100%;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.03);
  border: 1.5px solid rgba(127, 232, 255, 0.08);
  border-radius: 16px;
  color: #EAF6FF;
  font-size: 16px;
  font-family: 'Inter', sans-serif;
  transition: all 0.3s ease;
  outline: none;
}

.input:focus {
  border-color: #00E5FF;
  box-shadow: 0 0 20px rgba(0, 229, 255, 0.12);
  background: rgba(0, 229, 255, 0.02);
}

.input::placeholder {
  color: #4D6A75;
  opacity: 0.6;
}

.input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
Input with Floating Label
css
.input-group {
  position: relative;
}

.input-group label {
  position: absolute;
  top: 14px;
  left: 18px;
  color: #4D6A75;
  font-size: 14px;
  transition: all 0.2s ease;
  pointer-events: none;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: -10px;
  left: 14px;
  font-size: 11px;
  color: #00E5FF;
  background: #050A14;
  padding: 0 4px;
}
Input with Icon
css
.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrap .icon {
  position: absolute;
  left: 16px;
  color: #4D6A75;
}

.input-wrap input {
  padding-left: 44px;
}

.input-wrap:focus-within .icon {
  color: #00E5FF;
}
OTP Input
css
.otp-input {
  width: 52px;
  height: 64px;
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.03);
  border: 2px solid rgba(127, 232, 255, 0.08);
  border-radius: 16px;
  color: #EAF6FF;
  transition: all 0.3s ease;
}

.otp-input:focus {
  border-color: #00E5FF;
  box-shadow: 0 0 25px rgba(0, 229, 255, 0.15);
  transform: scale(1.04);
}
Validation States
Error State
css
.input.error {
  border-color: #FF4C4C;
  box-shadow: 0 0 20px rgba(255, 76, 76, 0.15);
}

.input-error {
  color: #FF4C4C;
  font-size: 12px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}
Success State
css
.input.success {
  border-color: #00FF99;
  box-shadow: 0 0 20px rgba(0, 255, 153, 0.1);
}
12. Cards
Glass Card
css
.card {
  background: rgba(10, 18, 32, 0.55);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border: 1px solid rgba(127, 232, 255, 0.12);
  border-radius: 32px;
  padding: 24px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8);
  transition: all 0.3s ease;
}

.card:hover {
  border-color: rgba(127, 232, 255, 0.25);
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.9), 0 0 50px rgba(0, 229, 255, 0.06);
}
Dashboard Card
css
.card-stats {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-stats .value {
  font-size: 32px;
  font-weight: 700;
  font-family: 'Orbitron', monospace;
  color: #00E5FF;
}

.card-stats .label {
  font-size: 13px;
  color: #8EBBC6;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
Card Variations
Type	Padding	Border Radius	Usage
Feature	24px	20px	Feature sections
Glass	24-32px	32-48px	Login, signup
Stats	16-20px	16px	Dashboard metrics
Compact	12-16px	12px	Sidebar items
13. Icons
Style Guidelines
Style: Outline, consistent stroke width (1.5px)

Family: Font Awesome 6 Pro (or similar)

Size: 16px, 20px, 24px, 32px, 48px

Color: Inherit or explicit with opacity

Icon Sizes
Name	Size	Usage
Tiny	12px	Inline with small text
Small	16px	Buttons, labels
Medium	20px	Input icons
Large	24px	Section icons
XL	32px	Feature icons
XXL	48px	Hero icons
Icon Colors
css
.icon-primary { color: #00E5FF; }
.icon-secondary { color: #8EBBC6; }
.icon-muted { color: #4D6A75; }
.icon-success { color: #00FF99; }
.icon-danger { color: #FF4C4C; }
14. Animations
Timing & Easing
Duration	Usage
150ms	Micro-interactions
250ms	Hover, focus
350ms	Transitions
500ms	Fade in/out
800ms	Complex animations
1200ms	Hero animations
Easing Curves
css
:root {
  --ease-in: cubic-bezier(0.42, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.58, 1);
  --ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.23, 1, 0.32, 1);
}
Key Animations
Fade In
css
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

.fade-in {
  animation: fadeIn 500ms var(--ease-smooth) both;
}
Slide Up
css
@keyframes slideUp {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}

.slide-up {
  animation: slideUp 700ms var(--ease-smooth) both;
}
Glow Pulse
css
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 40px rgba(0, 229, 255, 0.2); }
  50% { box-shadow: 0 0 60px rgba(0, 229, 255, 0.4); }
}

.pulse-glow {
  animation: pulseGlow 2s ease-in-out infinite;
}
Float
css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.float {
  animation: float 3s ease-in-out infinite;
}
Spin Ring
css
@keyframes spinRing {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.ring-spin {
  animation: spinRing 8s linear infinite;
}
Particle Float
css
@keyframes floatParticle {
  0% { transform: translateY(100vh) scale(0.3); opacity: 0; }
  10% { opacity: 0.25; }
  90% { opacity: 0.25; }
  100% { transform: translateY(-10vh) scale(1); opacity: 0; }
}
Reduced Motion
css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
15. Accessibility
ARIA Guidelines
Element	ARIA Attribute	Example
Button	aria-label	<button aria-label="Close modal">×</button>
Input	aria-label, aria-invalid	<input aria-label="Email" aria-invalid="false">
Alert	role="alert"	<div role="alert">Error message</div>
Navigation	role="navigation"	<nav role="navigation">...</nav>
Main	role="main"	<main role="main">...</main>
Card	role="region"	<div role="region" aria-label="User profile">
Semantic HTML
html
<!-- ✅ Correct -->
<header>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/">Home</a></li>
    </ul>
  </nav>
</header>

<main role="main">
  <article>
    <h1>Page Title</h1>
    <section aria-labelledby="section-title">
      <h2 id="section-title">Section</h2>
      <p>Content</p>
    </section>
  </article>
</main>

<footer>
  <p>&copy; 2026 JARVIS_X</p>
</footer>
Keyboard Navigation
Tab Order: Logical, left-to-right, top-to-bottom

Focus Indicators: 2px solid #00E5FF, offset 2px

Skip Links: Provide "Skip to main content"

Keyboard Shortcuts: Document all shortcuts

css
:focus-visible {
  outline: 2px solid #00E5FF;
  outline-offset: 2px;
}

.skip-link {
  position: absolute;
  top: -999px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  background: #0A1220;
  color: #00E5FF;
  z-index: 1000;
}

.skip-link:focus {
  top: 16px;
}
Color Contrast
Element	Background	Text	Ratio
Primary Text	#050A14	#EAF6FF	16:1
Secondary Text	#050A14	#8EBBC6	8:1
Muted Text	#050A14	#4D6A75	4.5:1
Accent	#050A14	#00E5FF	7:1
16. Naming Convention
HTML Classes (BEM)
css
/* Block */
.card { }

/* Element */
.card__header { }
.card__body { }
.card__footer { }

/* Modifier */
.card--featured { }
.card--compact { }
.card--glass { }

/* Component */
.btn { }
.btn--primary { }
.btn--large { }
CSS Files
text
styles/
  ├── base/
  │   ├── reset.css
