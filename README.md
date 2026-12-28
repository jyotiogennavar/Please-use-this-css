# Please Use This

## Project Overview

Please Use This is an interactive collection of practical CSS and JavaScript demos, experiments, and frontend techniques.

The project is built to explore, demonstrate, and document useful frontend capabilities through isolated, working examples.

Each demo should focus on one specific concept, technique, browser API, or problem-solving pattern. Demos should be visually clear, interactive where appropriate, and easy to understand.

This repository is primarily an educational and experimental project.

## Primary Objectives

When working on this project, prioritise:

1. Demonstrating real-world CSS and JavaScript techniques.
2. Keeping each demo focused on a single concept.
3. Making examples interactive and visually understandable.
4. Writing clean, reusable, maintainable code.
5. Using modern browser capabilities and CSS features.
6. Keeping implementations lightweight and avoiding unnecessary dependencies.
7. Making demos suitable for recording short educational videos.

## Tech Stack

- Framework: Next.js (App Router)
- Library: React
- Language: JavaScript
- Styling: CSS
- Package manager: npm

Use the existing project configuration and dependencies. Do not introduce additional libraries unless there is a clear requirement.

## Project Organisation

Organise demos by category and keep individual experiments isolated.

```
app/
├── demos/
│   ├── css/
│   └── javascript/
├── components/
├── layout.js
└── page.js

components/
public/
styles/
```

Follow the actual existing project structure when implementing changes. Do not restructure the application unnecessarily.

## Development Guidelines

### CSS

- Prefer modern CSS features over JavaScript-based workarounds when appropriate.
- Use semantic class names.
- Prefer CSS custom properties for reusable values.
- Use modern layout techniques such as Grid and Flexbox.
- Avoid unnecessary absolute positioning.
- Use responsive units and fluid sizing where appropriate.
- Consider accessibility, reduced motion, and responsive behaviour.
- Avoid excessive specificity and !important.
- Keep demo-specific styles scoped to their respective demos.

### JavaScript

- Use modern JavaScript syntax.
- Prefer native browser APIs and built-in methods.
- Avoid unnecessary abstractions.
- Keep functions small and focused.
- Handle relevant edge cases.
- Avoid adding dependencies for functionality that can be implemented natively.

### React / Next.js

- Follow App Router conventions.
- Use Server Components by default.
- Add 'use client' only when client-side interactivity or browser APIs are required.
- Keep components modular and reusable where it makes sense.
- Avoid unnecessary state and effects.
- Follow existing naming and file organisation conventions.

## Demo Guidelines

Every demo should:

- Have a clear and descriptive title.
- Demonstrate one primary concept.
- Include a working implementation, not just a static illustration.
- Be easy to understand without extensive explanation.
- Work across reasonable viewport sizes.
- Include meaningful examples and edge cases where relevant.
- Avoid unrelated UI elements or unnecessary complexity.

When appropriate, include:

- A short explanation of the technique.
- A practical use case.
- The relevant code snippet.
- Interactive controls to experiment with the concept.
- Browser compatibility notes for newer features.

## Design Guidelines

The project should feel like a modern frontend playground.

- Keep the interface minimal and content-focused.
- Prioritise the demo over decorative UI.
- Use consistent spacing, typography, and visual hierarchy.
- Make interactive elements obvious.
- Use subtle transitions and animations where they improve understanding.
- Avoid excessive gradients, shadows, and decorative effects.
- Ensure code examples are readable.

## Adding a New Demo

When adding a demo:

1. Identify the category: CSS or JavaScript.
2. Create a dedicated component or page following the existing architecture.
3. Keep implementation and styles isolated.
4. Add the demo to the appropriate navigation or listing.
5. Ensure the demo works independently.
6. Test responsive behaviour and interactions.
7. Verify that existing demos are unaffected.

Do not modify unrelated demos or shared components unless necessary.

## Browser Compatibility

The project intentionally explores modern CSS and browser APIs.

- Prefer widely supported features for general-purpose demos.
- Newer or experimental features are welcome when they are the subject of the demo.
- Clearly identify browser support limitations when relevant.
- Provide fallbacks only when they add value to the demonstration.

## Agent Instructions

When contributing to this repository:

- First inspect the existing implementation and project structure.
- Follow established patterns rather than introducing a new architecture.
- Do not assume a library or dependency is installed; inspect package.json.
- Avoid unnecessary refactoring.
- Do not modify global styles when local styles are sufficient.
- Do not introduce TypeScript unless explicitly requested.
- Do not add dependencies without justification.
- Keep code readable and easy to explain.
- Ensure all demos are functional, not placeholder implementations.
- Run relevant linting or build checks after making changes.
- Report what was implemented, which files were changed, and any known limitations.

## Definition of Done

A demo is considered complete when:

- The concept is correctly implemented.
- The example works as intended.
- The UI is understandable and usable.
- Responsive behaviour is considered.
- No unnecessary dependencies or unrelated changes are introduced.
- Relevant checks pass.
