# Scrolling story home

**Why:** Cardozo Enchilados no longer takes regular orders. The home page should show what was made
and how it grew, and lead people with an event to the contact form.

**Approved design:** mockup round 4, with no "my brother" wording.

**Chapters**
1. Opening: four steps of text beside a sticky cup. Plain watermelon rings get coated as you scroll.
2. Sharing it: stacked tubs, first post in January 2024, real Instagram comments as a small chat (no usernames).
3. Family and friends, parties, quinceañeras.
4. Packaging: no label, Chilitos Locos, Enchilados, Cardozo Enchilados.
5. Selling at a fruteria (El Paletero, August 2024).
6. Pop-ups, the UTD club fundraiser, and Andrew selling at schools.
7. Dallas to Seattle, then all twelve candies, each linking to its page.
8. "Need candy for a party?" linking to `/contact`.

**Copy rules:** plain and sincere, only facts Anthony confirmed. Credit "we" for the fruteria, pop-ups and fundraiser.

**Approaches considered:** a scroll animation library (extra weight for one effect); CSS scroll-driven
animations (not in every browser yet); one small scroll listener setting CSS variables. Chosen: the listener.

**Constraints:** static page, no new runtime library besides self-hosted fonts; readable without motion
(`prefers-reduced-motion`) and without `IntersectionObserver`; photos carry no metadata and show no bystanders.

**Not included:** round 5's candy confetti, packaging arrows and colour blocks; rewriting the About page.
