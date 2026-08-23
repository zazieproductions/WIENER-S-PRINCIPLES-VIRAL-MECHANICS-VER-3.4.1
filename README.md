# Cybernetic Feedback Loops: Wiener’s Principles of Viral Mechanics

> **Version 3.4.1**  
> **Type:** Interaction Study / Net-Art / Research Artifact  
> **Status:** Exhibition Ready

![Cybernetic Loop Diagram](./assets/technical-diagram.svg)

## Conceptual Premise

*Cybernetic Feedback Loops* is an experimental interaction study that explores the intersection of **Norbert Wiener’s cybernetic principles** and the addictive architecture of **modern gamified referral mechanics**. 

In his 1948 work *Cybernetics: Or Control and Communication in the Animal and the Machine*, Wiener defined cybernetics as the scientific study of control and communication in the animal and the machine, centered around the concept of the **feedback loop**. 

This artifact deconstructs the contemporary "viral loop" into four distinct cybernetic stages:
1.  **User Action (The Input):** The initial energy injected into the system.
2.  **Visual Reward (Positive Feedback):** Immediate sensory reinforcement designed to stabilize the behavior.
3.  **Status Bar (Metric Ascension):** The quantification of growth, providing a sense of progress through homeostasis.
4.  **Social Flex (Signal Propagation):** The output that serves as a new input for external systems, completing the cycle.

## Interaction Logic

The experiment operates as a closed-loop system. The user triggers the cycle, initiating a sequence of automated feedback signals.

- **Trigger:** Initiates the flow from Action to Reward.
- **Micro-Rewards:** The system provides synchronized audio-visual feedback (Golden Chimes + Confetti) to encourage repeated interaction.
- **Metric Calibration:** Real-time calculation of "Viral Coefficients" and "Ascension Levels" simulate the experience of growth within a digital ecosystem.
- **Signal Propagation:** The loop concludes by prompting the user to broadcast their status, effectively recruiting new nodes into the cybernetic network.

## Technical Approach

This project is built with a focus on legibility, portability, and "dependency-light" architecture, favoring native web technologies.

- **Visualization:** [D3.js](https://d3js.org/) is used to render the 4-stage cybernetic cycle as a dynamic vector diagram, complete with animated flow particles representing data transmission.
- **Sonification:** Web Audio API generates procedural "Golden Chimes," ensuring a low-latency, deterministic reward sound without external assets.
- **Particle System:** A custom HTML5 Canvas implementation handles the reward confetti, optimized for high frame rates across devices.
- **Typography:** Uses *Inter* for structural UI and *JetBrains Mono* for system logs to emphasize the tension between user experience and machine logic.

## Exhibition & Installation

### Local Execution
The project is a static web artifact. To run it locally:
1. Clone the repository.
2. Open `index.html` in any modern web browser.
3. For the best experience, use a local server to handle ES modules:
   ```bash
   python3 -m http.server 8000
   # or
   npx serve .
   ```

### Hardware Recommendations
- **Display:** Minimum 1280x800 resolution.
- **Audio:** Stereo output required for sonification.
- **Interface:** Mouse or Trackpad (hover states provide critical research data via tooltips). Keyboard shortcuts: `SPACE` to trigger, `R` to reset.

### Research Context

The study focuses on the *accidental friction* versus *intentional friction* in viral systems...

**Author:** [Your Identity/Studio]  
**Archive Date:** 2026-08-23
