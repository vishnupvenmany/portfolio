Absolutely. I’d make it **more agent-friendly rather than merely shorter**. The big improvement is separating **non-negotiable rules, existing-site preservation, desired experience, and implementation phases**. Your original already has the right vision, but a coding agent can lose the plot when everything is presented with equal priority.

Here’s the version I’d actually give Freebuff.

# VISHNU.DEV — INTERACTIVE SPACE UNIVERSE

You are modifying my **EXISTING personal portfolio website**.

Your job is to evolve the current portfolio into an immersive, futuristic developer universe while preserving the existing website and its working functionality.

---

# 0. HIGHEST-PRIORITY RULES

These rules override everything else in this specification.

1. **DO NOT rebuild the website from scratch.**
2. **DO NOT replace the existing architecture unless there is a strong technical reason.**
3. **DO NOT remove working functionality.**
4. **DO NOT modify unrelated sections of the website.**
5. **DO NOT invent portfolio content.**
6. **DO NOT implement the entire universe in one step.**
7. **Inspect the existing codebase BEFORE modifying anything.**
8. **Reuse existing components, animations, routing, styles and state management wherever practical.**
9. **Keep the normal portfolio navigation functional.**
10. **The interactive universe must enhance the portfolio, not make it harder to use.**
11. **Performance is a first-class requirement.**
12. **After every implementation phase, run the appropriate checks/build and fix errors before continuing.**

If a requirement conflicts with the existing architecture, prefer the smallest safe change.

---

# 1. FIRST ACTION: INSPECT, DO NOT MODIFY

Before changing any file, inspect the entire relevant codebase.

Determine:

* framework
* entry points
* routing
* page structure
* component structure
* state management
* animation system
* styling system
* existing "Enter My World" implementation
* existing world/map implementation
* navigation
* responsive behavior
* reusable components
* assets
* package/dependency setup

Identify exactly which files control:

* Hero
* Navbar
* Enter My World
* World Mode
* world/map rendering
* player movement
* camera
* animations
* navigation
* project sections
* responsive behavior

Then provide me with:

### CURRENT ARCHITECTURE

A concise explanation of how the current portfolio works.

### REUSE PLAN

Which existing components should be reused.

### CHANGE PLAN

Which files/components need modification.

### RISK CHECK

Potential performance, compatibility or architectural risks.

### IMPLEMENTATION PLAN

A phased plan following the implementation order below.

**DO NOT modify files during this inspection phase.**

Wait for my instruction before implementing.

---

# 2. EXISTING PORTFOLIO IDENTITY

The portfolio belongs to:

**Vishnu**

Positioning:

**Software Developer & AI Enthusiast**

Preserve the existing visual identity:

* near-black background
* neon green accent
* futuristic developer aesthetic
* glowing particles
* network/node animations
* bold white typography
* subtle green glow
* minimal futuristic UI

Do not redesign the normal portfolio unnecessarily.

---

# 3. EXISTING WORLD

The portfolio already has an interactive:

**ENTER MY WORLD**

experience.

The current world contains concepts such as:

* Home
* About
* Works
* Experience
* Education

The existing implementation should be **evolved**, not discarded.

The new direction is:

# VISHNU.DEV — A DEVELOPER UNIVERSE

The visitor should feel that they are exploring a miniature universe representing Vishnu's developer journey.

Conceptual mapping:

* Portfolio = Universe
* User = Explorer / spacecraft
* Major sections = Celestial destinations / solar systems
* Projects = Planets
* Experience = Orbital stations
* Education = Constellation
* Contact = Signal / Beacon

The visitor should **discover information through exploration**, rather than simply clicking website buttons.

---

# 4. CREATIVE DIRECTION

The experience should feel:

* cinematic
* exploratory
* futuristic
* mysterious
* premium
* technically impressive
* intuitive
* original

It is NOT a literal video game.

Do not copy:

* copyrighted games
* game-specific UI
* copyrighted characters
* copyrighted logos
* copyrighted environments
* copyrighted sounds
* recognizable game assets

Use only the general concepts of:

* exploration
* navigation
* discovery
* environmental storytelling
* scale
* space travel

Everything should be original.

---

# 5. ENTERING WORLD MODE

Keep the existing:

**ENTER MY WORLD**

button.

Clicking it should transition into World Mode without reloading the page.

Preferred transition:

1. Existing green network becomes brighter.
2. Network nodes separate.
3. Camera pulls backward.
4. Network transforms into stars.
5. Background transitions into deep space.
6. Celestial objects appear.
7. Spacecraft appears.
8. Exploration begins.

Target duration:

**2–4 seconds**

Provide:

**SKIP**

for users who want to bypass the animation.

---

# 6. SPACE ENVIRONMENT

Create a lightweight space environment using the technologies already appropriate for the project.

Possible techniques:

* CSS
* Canvas
* SVG
* lightweight 2.5D
* WebGL only when genuinely useful

Environment elements:

* dark space
* stars
* subtle nebula/fog
* green glowing celestial objects
* distant particles
* orbital paths
* subtle parallax
* navigation lines
* ambient motion

Do NOT make the screen predominantly green.

Green should primarily be used for:

* highlights
* stars
* navigation
* important objects
* glow
* interaction states

Most of the environment should remain dark.

---

# 7. PLAYER / SPACECRAFT

Replace the previous map/player concept with a small futuristic explorer.

Possible visual forms:

* minimal spacecraft
* glowing triangular ship
* futuristic shuttle
* exploration drone

Keep it lightweight.

Do NOT create a detailed 3D model unless the existing project already supports it appropriately.

The spacecraft needs:

* smooth movement
* subtle engine glow
* directional orientation
* idle animation
* camera following

---

# 8. DESKTOP MOVEMENT

Support:

* WASD
* arrow keys
* mouse interaction where appropriate

Movement should use:

* acceleration
* deceleration
* smooth interpolation
* subtle inertia
* camera follow

Do NOT make the player teleport as the primary movement method.

Movement should feel smooth but not frustrating.

---

# 9. MOBILE

Do not require WASD on mobile.

Provide an intuitive alternative such as:

* tap-to-navigate
* swipe/drag navigation
* simple virtual controls if necessary

Keep normal portfolio navigation accessible on mobile.

On lower-powered devices, simplify the space experience.

---

# 10. WORLD STRUCTURE

The universe should contain these major destinations:

### ABOUT SYSTEM

A small solar system representing:

* who Vishnu is
* developer journey
* interests
* background

### PROJECT SYSTEM

The primary destination containing project planets.

### SKILLS SYSTEM

A technology constellation representing real skills.

### EXPERIENCE

An orbital station representing real experience.

### EDUCATION

A constellation representing education milestones.

### CONTACT

A distant signal/beacon representing contact information.

---

# 11. ABOUT SYSTEM

Create an:

**ABOUT SYSTEM**

The central star represents Vishnu.

Orbiting objects can represent:

* identity
* developer journey
* interests
* background

As the spacecraft approaches:

1. system becomes brighter
2. subtle location label appears
3. information progressively reveals

Do not immediately navigate to a separate webpage.

Prefer an in-world contextual panel/overlay.

---

# 12. PROJECT SYSTEM

This should be one of the largest destinations.

Create:

**PROJECT SYSTEM**

The central star represents Vishnu's projects.

Individual planets represent individual projects.

One known project is:

**iBuddy / Sales Assist**

The project planet should have its own visual identity.

Distance-based information should progressively appear.

Far:

```text
PROJECT SYSTEM
```

Closer:

```text
iBUDDY
```

Very close:

```text
iBUDDY

AI-powered sales assistant

Flutter • AI • APIs • MVVM
```

Use ONLY project information already present in the existing portfolio, resume or codebase.

Do not invent details.

The information should feel discovered rather than displayed as a generic project card.

---

# 13. PROJECT INTERACTION

"Explore" should only appear when exploration is actually possible.

When sufficiently close to a project planet, show something such as:

**ENTER ORBIT**

or:

**EXPLORE PROJECT**

Project details may contain:

* project name
* description
* problem
* solution
* technologies
* features
* screenshots
* GitHub
* demo

Only display information that actually exists.

When project detail is open:

**B / ESC → return to the world**

Then:

**B / ESC → exit World Mode**

Do not reload the page.

---

# 14. SKILLS SYSTEM

Create:

**SKILLS**

with a central:

**TECH STACK**

and surrounding technology objects.

Only use technologies that genuinely exist in the portfolio/resume/codebase.

Potential examples, ONLY IF PRESENT:

* Flutter
* Python
* Java
* Dart
* JavaScript
* Node.js
* APIs
* AI
* Git

Do not invent skills.

The visual should feel like a technology constellation rather than a grid of skill cards.

---

# 15. EXPERIENCE

Represent experience as an orbital station or futuristic structure.

When approached, reveal real information such as:

* role
* organization
* duration
* responsibilities
* technologies
* relevant work

Use only existing portfolio/resume information.

---

# 16. EDUCATION

Represent education as a constellation.

Use connected stars to represent actual education milestones.

Information should reveal as the player approaches.

Do not invent institutions, degrees, dates or achievements.

---

# 17. CONTACT

Contact should feel like the final destination.

Represent it as a distant transmission beacon.

Example concept:

```text
INCOMING TRANSMISSION

VISHNU.DEV

Let's build something.

EMAIL
GITHUB
LINKEDIN
RESUME
```

Use only real links and contact information already present.

Do not invent URLs.

---

# 18. NO PERMANENT EXPLORE BUTTON

This is a major UX requirement.

Do NOT keep a permanent:

**HOME → EXPLORE**

button/panel inside World Mode.

Home is simply the spawn point.

"Explore" should appear contextually when the player reaches something that can actually be explored.

Examples:

```text
WORKS

[ ENTER ORBIT ]
```

or:

```text
iBUDDY

[ EXPLORE PROJECT ]
```

The interaction must have meaning.

---

# 19. DISTANCE-BASED DISCOVERY

World interactions should respond to distance.

Far away:

No UI.

Getting closer:

```text
SIGNAL DETECTED

PROJECT SYSTEM
```

Closer:

```text
PROJECT SYSTEM

ENTER ORBIT
```

Very close:

Show the relevant information.

This distance-based discovery is essential to the experience.

---

# 20. MINI-MAP / NAVIGATION RADAR

Add a small futuristic navigation radar.

It should appear in a corner.

It must NOT look like a normal website navigation menu.

It should resemble a spacecraft navigation system.

Display:

* player
* About
* Projects
* Skills
* Experience
* Education
* Contact

Use simplified celestial markers.

Concept:

```text
        ABOUT ●

                    ● PROJECTS


             ▲
            YOU

       ● SKILLS

                         ● EXPERIENCE

             ● EDUCATION

                    ● CONTACT
```

Use:

* dark translucent background
* subtle neon-green lines
* minimal UI

---

# 21. LIVE MINI-MAP

The radar must represent the player's actual position.

When the spacecraft moves:

* player marker moves
* direction indicator changes
* nearby destinations become brighter
* distant destinations become more subtle

Do NOT render another full 3D scene inside the mini-map.

Use lightweight coordinates.

---

# 22. EXPANDED STAR MAP

Add:

**M = Open Navigation Map**

Pressing M opens a larger star-map overlay.

It should show the entire portfolio universe.

Destinations are represented as celestial systems.

The user can select a destination.

Example:

```text
PROJECTS

SET COURSE: PROJECT SYSTEM
```

Selecting a destination should cause the spacecraft to smoothly travel toward it.

Do NOT instantly teleport unless technically necessary.

Press M again or close the overlay to return to exploration.

On mobile, provide a visible map control.

---

# 23. TWO NAVIGATION MODES

The user should be able to navigate through:

### FREE EXPLORATION

Fly manually and discover destinations.

### ASSISTED NAVIGATION

Use the radar/star map to locate a destination and set a course.

Neither should feel like a traditional website menu.

The visitor should feel like they are navigating a universe.

---

# 24. BACK SYSTEM

Implement:

**B = BACK**

and:

**ESC = BACK**

Behavior:

### Inside World

B / ESC:

Exit World Mode → return to normal portfolio.

### Inside Project/System Detail

B / ESC:

Close detail → return to World Mode.

Second B / ESC:

Exit World Mode.

Never trap the user inside World Mode.

Never reload the page.

---

# 25. NORMAL NAVIGATION MUST STILL WORK

The existing navbar must remain functional.

If the user is in World Mode and selects:

* Home → exit universe and go Home
* Works → exit universe and go Works
* Experience → exit universe and go Experience
* Skills → exit universe and go Skills
* About → exit universe and go About
* Contact → exit universe and go Contact

The universe is an enhanced experience, NOT the only way to navigate the portfolio.

---

# 26. HUD

Keep the HUD minimal.

Possible layout:

Top-left:

**VISHNU.DEV**

Top-right:

**EXIT WORLD**

Bottom-left:

```text
B  BACK
```

Bottom-right:

Navigation radar.

Near destinations:

Contextual discovery information.

Do not cover the screen with game-like UI.

---

# 27. VISUAL STYLE

Preserve:

* black
* neon green
* white
* dark gray
* subtle glow

Use green for:

* stars
* important celestial objects
* navigation
* selected destinations
* interaction states

Use:

* subtle gradients
* transparency
* blur where appropriate
* restrained glow

The result should feel:

**premium + cinematic + futuristic**

not like a generic gaming website.

---

# 28. PERFORMANCE

This is a portfolio, NOT a game.

Performance is extremely important.

Prefer lightweight implementations.

Avoid:

* huge game engines
* complex physics
* massive 3D models
* unnecessary dependencies
* excessive DOM elements
* expensive animation loops

Pause or reduce expensive animations when World Mode is inactive.

Support:

`prefers-reduced-motion`

When reduced motion is enabled, provide a simplified version.

---

# 29. RESPONSIVE DESIGN

Desktop gets the full experience.

Mobile gets a simplified experience.

Do not force complex 3D effects onto low-powered devices.

Reduce when necessary:

* particle count
* star count
* animation complexity
* depth effects

The actual portfolio content must remain accessible.

---

# 30. ACCESSIBILITY

The universe must NOT be the only way to access information.

Maintain normal navigation.

Support:

* keyboard navigation
* visible focus
* accessible controls
* readable text
* reduced motion
* mobile alternatives

---

# 31. CODE ARCHITECTURE

Use the existing project's conventions.

Do NOT blindly create an entirely new architecture.

Conceptually, the world may contain components such as:

```text
InteractiveWorld
    SpaceScene
    Spacecraft
    Camera
    SolarSystem
    Planet
    Destination
    NavigationRadar
    StarMap
    WorldHUD
    DiscoveryPrompt
    ProjectOrbit
    WorldTransition
```

Only introduce abstractions when they improve the existing architecture.

Keep components modular and maintainable.

---

# 32. CONTENT RULE

NEVER invent portfolio information.

Use only:

* existing website content
* existing project information
* provided resume information
* existing codebase information

Never invent:

* projects
* companies
* achievements
* certifications
* technologies
* statistics
* clients
* experience
* links

If information is missing:

* use an appropriate placeholder, OR
* ask me for the information

Do not fabricate it.

---

# 33. IMPLEMENTATION STRATEGY

Implement incrementally.

Do NOT attempt the entire universe in one operation.

Follow this exact order:

### PHASE 1

Convert the existing world/map environment into the space environment.

### PHASE 2

Add spacecraft/player movement.

### PHASE 3

Create ONE working solar system:

**PROJECT SYSTEM**

### PHASE 4

Add ONE project planet:

**iBUDDY**

### PHASE 5

Implement distance-based discovery.

### PHASE 6

Implement project detail / orbit interaction.

### PHASE 7

Implement the mini-map.

### PHASE 8

Implement the expanded star map.

### PHASE 9

Add:

* About
* Skills
* Experience
* Education
* Contact

### PHASE 10

Implement B / ESC navigation.

### PHASE 11

Implement mobile controls.

### PHASE 12

Optimize performance and polish animations.

---

# 34. PHASE EXECUTION RULE

After completing each phase:

1. Run the project's appropriate validation commands.
2. Check for build/runtime errors.
3. Fix errors caused by your changes.
4. Check that existing functionality still works.
5. Review the diff.
6. Report which files were changed.
7. Stop.

**Do NOT automatically continue to the next phase.**

Wait for my instruction.

---

# 35. IMPORTANT AGENT BEHAVIOR

Before editing a file:

* understand why it needs editing
* inspect its dependencies
* identify whether an existing component can be reused

Before creating a new dependency:

* check whether the project already has an equivalent capability
* prefer existing dependencies
* explain why a new dependency is necessary

Before deleting code:

* verify that it is unused
* do not delete working functionality simply because a new implementation looks cleaner

Before changing global styles:

* check what other pages/components depend on them

Before changing routing:

* understand all current routes and navigation behavior

Keep changes focused.

---

# 36. FINAL EXPERIENCE

The finished portfolio should communicate:

**VISHNU.DEV is not merely a portfolio.**

It is a small universe representing Vishnu's journey as a developer.

The visitor should be able to:

**ENTER → FLY → DISCOVER → APPROACH → LEARN → EXPLORE → NAVIGATE → RETURN**

The intended feeling is:

> "I didn't just browse his portfolio. I explored it."

But never sacrifice:

* usability
* accessibility
* performance
* recruiter friendliness
* existing functionality

for visual spectacle.

---

# START HERE

Do NOT modify anything yet.

First inspect the existing project and produce:

1. Current architecture
2. Existing world implementation
3. Relevant files
4. Reusable components
5. Required changes
6. Risks
7. Recommended phased implementation plan

Then wait for my approval.
