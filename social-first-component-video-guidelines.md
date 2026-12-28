# Social-First Component & Demo Video Guidelines

## Purpose

Every component we build is intended to become a short, polished video
for **X, LinkedIn, and Bluesky**.

The goal is not merely to demonstrate that a CSS or JavaScript technique
works. The goal is to make the idea immediately understandable, visually
compelling, and easy to follow in a short social video.

**Priority order:** 1. Visual clarity 2. Text readability 3. Immediate
attention 4. Smooth, intentional flow 5. Technical accuracy 6. Visual
polish

If an effect looks impressive but makes the concept harder to
understand, simplify it.

------------------------------------------------------------------------

## 1. Start with the communication goal

Before building, define:

-   **Core idea:** What single concept should viewers understand?
-   **Visual proof:** What should they see that makes the concept click?
-   **Takeaway:** What should they remember after watching?
-   **Format:** Is this a comparison, a feature reveal, a visual
    explanation, or a practical tip?

Keep each video focused on one main idea. Avoid adding controls, labels,
details, or secondary examples unless they improve understanding.

### Choose the right presentation

  -----------------------------------------------------------------------
  Content type                        Best presentation
  ----------------------------------- -----------------------------------
  A vs B comparison                   Clear side-by-side or before/after

  New CSS feature                     One strong example with a visible
                                      result

  Visual effect                       Focused demonstration with minimal
                                      annotation

  Layout technique                    Show the structure and the
                                      resulting layout

  JavaScript behaviour                Show the interaction and the
                                      observable outcome

  Multiple values or variants         A controlled sequence, not a
                                      crowded grid
  -----------------------------------------------------------------------

Do not force every component into a comparison format.

------------------------------------------------------------------------

## 2. Visual clarity comes first

-   Make the main subject large enough to understand at a glance.
-   Use a clear visual hierarchy: **main example → supporting label →
    secondary detail**.
-   Keep the composition focused. Remove decoration that competes with
    the concept.
-   Use spacing and alignment consistently.
-   Make important differences visually obvious.
-   Avoid tiny examples, dense layouts, unnecessary panels, and
    excessive UI chrome.
-   Ensure the component still makes sense when viewed quickly and
    without narration.

A viewer should understand where to look within the first second.

------------------------------------------------------------------------

## 3. Text must be readable in a video

Assume the video will be viewed on a phone, often in a feed, without
being opened full-screen.

-   Use short, direct labels.
-   Prefer plain language over long explanations.
-   Use a strong size contrast between the headline, primary labels, and
    supporting text.
-   Keep code snippets short and large enough to read.
-   Highlight only the relevant code or value.
-   Avoid paragraphs inside the demo.
-   Do not place essential text close to the edges.
-   Maintain strong contrast in both light and dark themes.
-   Never rely on colour alone to communicate a difference.

### Text hierarchy

Use a consistent hierarchy:

1.  **Headline:** the concept or question.
2.  **Primary label:** the name of the technique, state, or comparison.
3.  **Demo content:** the visual example.
4.  **Supporting note:** only when needed to prevent misunderstanding.

Do not show all four levels if the video does not need them.

------------------------------------------------------------------------

## 4. Capture attention without adding noise

The opening frame should communicate the topic immediately.

Good ways to create attention:

-   A striking visual result.
-   A clear before/after.
-   A surprising interaction.
-   A strong contrast between two approaches.
-   A simple question that the demo answers.
-   A visible transformation that begins quickly.

Avoid:

-   Long intros or title-only opening frames.
-   Decorative motion unrelated to the concept.
-   Too many colours or competing focal points.
-   Excessive glow, gradients, shadows, or glass effects.
-   Animations that delay the actual demonstration.

Attention should come from the idea and its presentation, not visual
clutter.

------------------------------------------------------------------------

## 5. Design the video flow before polishing the component

Think in beats, not just screens. A useful default sequence is:

1.  **Hook:** establish the idea immediately.
2.  **Context:** show the starting state or the problem.
3.  **Demonstration:** reveal the technique or interaction.
4.  **Payoff:** hold the result long enough to understand it.
5.  **Takeaway:** reinforce the key difference or benefit, if needed.

Not every video needs all five beats. Remove any beat that adds no
value.

### Pacing

-   Give viewers enough time to read each important label.
-   Avoid abrupt transitions between unrelated states.
-   Use motion to guide attention, not merely to make the demo feel
    animated.
-   Keep transitions consistent in direction, timing, and easing.
-   Let important results settle before moving on.
-   Avoid rapid flashing, jitter, unnecessary looping, and motion that
    makes text difficult to read.
-   Prefer a short, deliberate sequence over many fast interactions.

The viewer should never have to work out what changed or where to look
next.

------------------------------------------------------------------------

## 6. Motion and interaction rules

-   Every animation must explain, reveal, compare, or direct attention.
-   Use one primary motion at a time.
-   Keep the main content stable while secondary elements animate.
-   Use consistent easing and duration across related transitions.
-   Avoid animating large amounts of text or several unrelated elements
    simultaneously.
-   Do not make the viewer wait for an interaction to complete before
    the result becomes clear.
-   Make state changes visibly distinct.
-   If a control is included, its purpose must be obvious and its effect
    immediate.

Use interaction only when it helps demonstrate the concept. A static
visual is often better for a feature that does not need user input.

------------------------------------------------------------------------

## 7. Composition and social-video framing

-   Design for a **vertical-first viewing experience**, while keeping
    the composition adaptable to landscape crops when practical.
-   Use a deliberate aspect ratio for the final video rather than
    relying on an accidental browser viewport.
-   Keep the important content within a generous safe area.
-   Avoid placing labels or code at the extreme top, bottom, or sides.
-   Make the demo readable at the actual exported video size, not only
    on a large development monitor.
-   Keep the visual centre of gravity clear.
-   Avoid excessive empty space, but do not fill every area.

If one layout cannot work well in both vertical and landscape formats,
prioritise the intended primary format and create a separate composition
when necessary.

------------------------------------------------------------------------

## 8. Colour, contrast, and visual consistency

-   Use colour to encode meaning consistently.
-   Keep the palette restrained.
-   Ensure text and important boundaries have sufficient contrast.
-   Use backgrounds that make the component stand out without competing
    with it.
-   Check gradients, transparency, blur, and blend effects against the
    actual background.
-   Test both light and dark appearances when the component supports
    them.
-   Do not use a colour effect if it obscures edges, labels, or the
    behaviour being demonstrated.

Visual effects are supporting actors. The concept remains the subject.

------------------------------------------------------------------------

## 9. Code and technical presentation

-   Show only the code needed to explain the idea.
-   Keep code formatting consistent and readable.
-   Use syntax highlighting sparingly and meaningfully.
-   Highlight the exact property, value, or line that matters.
-   Ensure the displayed result genuinely corresponds to the code.
-   Avoid showing code and a complex demo competing for equal attention.
-   Do not sacrifice technical correctness for a more dramatic visual.

If the code is not essential to understanding the visual result,
consider showing it in the post caption instead.

------------------------------------------------------------------------

## 10. Build and review workflow

For every new component:

### Before implementation

-   [ ] Write the one-sentence takeaway.
-   [ ] Identify the strongest visual proof.
-   [ ] Choose the correct format: comparison, reveal, explanation, or
    interaction.
-   [ ] Sketch the sequence of video beats.
-   [ ] Decide what information can be removed.

### During implementation

-   [ ] Build the main visual before adding decoration.
-   [ ] Establish the text hierarchy early.
-   [ ] Use realistic, legible content.
-   [ ] Add only purposeful motion.
-   [ ] Keep the composition within the intended video frame.
-   [ ] Make the demo understandable without narration.

### Before recording/export

-   [ ] Preview at the final video dimensions.
-   [ ] Preview at phone-sized scale.
-   [ ] Check the first frame: is the topic immediately clear?
-   [ ] Check that every label can be read comfortably.
-   [ ] Check that transitions are smooth and not distracting.
-   [ ] Check that the key result stays visible long enough.
-   [ ] Check for clipping, overflow, awkward wrapping, and edge
    collisions.
-   [ ] Check that the video works without sound.
-   [ ] Remove any element that does not improve clarity or impact.

------------------------------------------------------------------------

## 11. Final quality gate

Score each dimension from 1 to 5.

  -----------------------------------------------------------------------
  Dimension                           Review question
  ----------------------------------- -----------------------------------
  Clarity                             Can someone understand the concept
                                      quickly?

  Readability                         Is all essential text readable on a
                                      phone?

  Attention                           Does the opening frame make someone
                                      pause?

  Flow                                Does the sequence feel natural and
                                      easy to follow?

  Focus                               Is there one obvious focal point at
                                      a time?

  Accuracy                            Does the demo correctly represent
                                      the technique?

  Polish                              Do spacing, alignment, motion, and
                                      styling feel intentional?
  -----------------------------------------------------------------------

**Minimum publishing bar:** no score below 4.

If clarity or readability scores below 4, do not compensate with more
animation or decoration. Fix the hierarchy, scale, contrast, or sequence
first.

------------------------------------------------------------------------

## 12. Non-negotiable principles

1.  **Clarity beats cleverness.**
2.  **Readable beats dense.**
3.  **One strong idea beats many small ideas.**
4.  **Show the result early.**
5.  **Motion must have a purpose.**
6.  **The viewer should always know where to look.**
7.  **Design for the phone, not just the desktop.**
8.  **Do not add controls just because the demo is interactive.**
9.  **A clean static frame is better than unnecessary animation.**
10. **The component is not finished until the exported video works.**

### The final test

Watch the exported video once, at normal speed, on a phone-sized screen,
without pausing and without sound.

If the idea, text, and visual change are immediately understandable, the
component is ready to publish. If not, simplify it.
