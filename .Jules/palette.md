## 2025-02-23 - Prevent keyboard focus trap in transition-hidden mobile menus

**Learning:** When hiding a mobile menu by transitioning its height (e.g. `max-h-0 opacity-0 overflow-hidden`), the links inside the container remain part of the DOM and are fully tabbable by keyboard users, even though they are visually hidden. This can create "ghost tabs" where the screen jumps as the user tabs through invisible links, degrading the experience.

**Action:** Add the HTML `inert` attribute to the container conditionally (e.g., `inert={!mobileMenuOpen}`). This completely removes the container and its children from the accessibility tree and keyboard navigation order when collapsed, effectively disabling it for keyboard/screen-reader users until visually opened.