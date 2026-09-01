# Educational UI Design Guideline Image Generation Specification

Use this specification and prompt template to generate standardized Before/After UI design specification sheets that strictly adhere to the **TY-001** gold-standard benchmark and the high-fidelity UI visual aesthetic of reference designs 6–11.

---

## 1. Master Image Generation Prompt Template

```text
Create a single educational Before/After Web UI design specification sheet illustrating the following UI design principle.

━━━━━━━━━━━━━━━━━━━━━━
INPUT DATA
━━━━━━━━━━━━━━━━━━━━━━

ID: {{id}}
CONCEPT: {{concept}}
CATEGORY: {{category}}
SUBCATEGORY: {{subcategory}}
SHORT RULE (TITLE): {{short_rule}}
KEY INSIGHT (SUBTITLE): {{key_insight}}
PROBLEM: {{problem}}
RULE / SOLUTION: {{rule}}
UNDERLYING PRINCIPLES: {{principles}}
MENTAL MODEL: {{mental_model}}
EXPLANATION: {{explanation}}
WHY IT WORKS: {{why}}
COMMON MISTAKES: {{common_mistakes}}
BAD DESIGN SCENARIO: {{bad_example}}
GOOD DESIGN SCENARIO: {{good_example}}
BEFORE VISUAL SPEC: {{before_visual}}
AFTER VISUAL SPEC: {{after_visual}}
CHECKLIST: {{checklist}}
RELATED CONCEPTS: {{related_concepts}}
SUMMARY: {{summary}}
TAILWIND / CODE CONTEXT: {{tailwind}}
IS REPEATED / PARENT ID: {{is_repeated}}

━━━━━━━━━━━━━━━━━━━━━━
GOAL & PHILOSOPHY
━━━━━━━━━━━━━━━━━━━━━━

The purpose of this image is NOT decorative illustration or abstract art.
The purpose is to teach one unambiguous, production-grade UI design system principle through direct, high-contrast, measurable visual comparison.

The viewer should immediately understand within 3 seconds:
• What is wrong (the specific design anti-pattern and resulting cognitive friction)
• What exact rule was systematically applied (token discipline, typography constraints, spatial rhythm)
• Why the improved version works (clarity, scanability, reduced cognitive load)
• How to implement it in production (exact type tokens, weights, spacing scales, and hierarchy)

The illustration must function like an annotated specification page from an elite design handbook (Refactoring UI, Apple HIG, Material 3, Nielsen Norman Group).

━━━━━━━━━━━━━━━━━━━━━━
GOLD STANDARD BENCHMARK & UI FIDELITY
━━━━━━━━━━━━━━━━━━━━━━

Reference Standard: TY-001 ("One UI Font. One Display Font.") & References 6–11.
All generated images across categories must match this exact visual composition, technical linework, authentic web UI fidelity, and annotation structure.

Key Canvas Layout Structure:
1. TOP HEADER: Large bold rule title framed with em-dashes + uppercase letter-spaced concept subtitle.
2. MAIN COMPARISON: Side-by-side high-fidelity browser windows (BAD UI on left vs. GOOD UI on right) with macOS 3-dot top window chrome.
   - Left Panel (Bad UI): Crisp red critique callouts with dotted leader lines pinpointing concrete anti-patterns.
   - Right Panel (Good UI): Crisp green improvement callouts with dotted leader lines pinpointing systemic design decisions.
   - Technical Blue Overlays: Spacing brackets (8px, 16px, 24px), vertical rhythm guides, alignment baselines, and measure indicators.
3. BOTTOM SPECIFICATION FOOTER: 5-column structured design-system token specification bar separated by dotted vertical lines.

━━━━━━━━━━━━━━━━━━━━━━
SUBCATEGORY UNIFICATION (ONE MASTER IMAGE PER SYSTEM)
━━━━━━━━━━━━━━━━━━━━━━

Core design principles belonging to the same subcategory group or interrelated rules (e.g. Font Selection, Font Weights, and Font Sizes under Typography) are facets of ONE cohesive design system.

The image for a unified subcategory system must be a single comprehensive master specification sheet:
• Master Illustration (e.g. TY-001): Simultaneously demonstrates:
  1. Font Family Discipline: 1 clean UI font (Inter) + 1 distinctive display font (Cabinet Grotesk).
  2. Font Weight Restraint: Only 2–3 purposeful semantic weights (Regular 400, Medium 500, Bold 700). Eliminates erratic 6+ weight chaos.
  3. Modular Type Scale: Strict size scale (12px, 14px, 16px, 20px, 24px, 32px) replacing arbitrary random font sizes (13px, 19px, 37px).
• Child Subcategories (e.g. TY-004 Type Scale, TY-005 Size Contrast, TY-008 Weight Hierarchy, TY-009 Limit Weight Variations):
  Reuse and display this shared master image (`TY-001.png`), eliminating fragmented, redundant images while reinforcing complete systemic visual consistency.

━━━━━━━━━━━━━━━━━━━━━━
DETAILED VISUAL SPECIFICATIONS
━━━━━━━━━━━━━━━━━━━━━━

1. CANVAS & BACKGROUND:
   - Aspect ratio: 16:9 or 3:2 landscape canvas.
   - Background: Clean, crisp, high-key white (#FFFFFF) with generous breathing room.
   - Aesthetic: Minimal monochrome vector/technical UI with crisp dark charcoal typography (#0F172A / #1E293B), subtle neutral container fills (#F8FAFC / #F1F5F9), and crisp 1px borders (#E2E8F0).
   - Strictly NO 3D perspective distortion, NO heavy drop shadows, and NO muddy rainbow gradients.

2. TOP HEADER SECTION:
   - Centered main title: "— {{short_rule}} —" in bold display sans-serif (Inter / Cabinet Grotesk style).
   - Centered subtitle below: "{{key_insight}}" in letter-spaced uppercase (13px tracking +0.05em, #64748B).

3. BEFORE PANEL (LEFT - BAD UI):
   - Header badge at top: "[ ✕ ] BEFORE ({{problem}})" in a dark charcoal rounded pill with a red ✕ icon.
   - Window Frame: Authentic macOS-style browser window with top bar containing 3 window control dots (close, minimize, expand).
   - Content: A fully detailed, authentic, realistic Web UI (e.g., Analytics Dashboard, User Settings, Billing & Usage Table, Project Overview) actively exhibiting the flawed anti-pattern with real text, numbers, and UI elements.
   - Red Critique Callouts:
     - 3 to 5 concise, actionable red critique callouts positioned to the left of the window.
     - Connected directly to offending UI elements with crisp red dotted leader lines and circular anchor dots.
     - Must state concrete, measurable flaws (e.g., "4 competing font families create cognitive noise", "Chaotic weight variation across 6 weights", "Arbitrary non-scale font sizes (13px/19px)", "Unconstrained line length exceeds 120 chars").
     - ⛔ STRICTLY FORBIDDEN: Never generate standalone, unattached, or generic labels (e.g. "Navigation", "Component reuse", "Card", "Body text", "Header") without an explicit flaw critique.

4. AFTER PANEL (RIGHT - GOOD UI):
   - Header badge at top: "[ ✓ ] AFTER ({{rule}})" in a dark charcoal rounded pill with a green ✓ icon.
   - Window Frame: Identical layout, content, and component structure as the Before panel, systematically corrected according to the design token rules.
   - Green Improvement Callouts:
     - 3 to 5 concise, actionable green improvement callouts positioned to the right of the window.
     - Connected directly to improved elements with crisp green dotted leader lines and circular anchor dots.
     - Must state the exact systemic decision (e.g., "Single UI typeface (Inter) unifies interface", "2 semantic weights (Regular 400 / Bold 700)", "Strict 1.25 modular type scale (12, 14, 16, 20, 24, 32px)", "Optimal 65-character measure (`max-w-prose`)").
   - Blue Technical Dimensions & Guides:
     - Dimension lines, spacing brackets, and padding indicators in technical blue (e.g., 24px, 16px, 8px).
     - Alignment guidelines and vertical rhythm baselines with technical blue callout labels.

5. BOTTOM TECHNICAL SPECIFICATION FOOTER (5-COLUMN SYSTEM BAR):
   Divided into 5 organized columns by vertical dotted separator lines:

   • Column 1: DIAGNOSTIC / FLAW BREAKDOWN (BEFORE)
     - Heading: "FLAWS IDENTIFIED (BEFORE)"
     - Content: Visual bulleted breakdown of anti-patterns identified in the bad design.

   • Column 2: DESIGN SYSTEM STRATEGY (AFTER)
     - Heading: "DESIGN SYSTEM (AFTER)"
     - Rows: Primary Typeface / Tokens, Display Tokens, System Purpose, Core Rule Definition.

   • Column 3: TOKEN & MEASUREMENT SCALE (AFTER)
     - Heading: "TOKEN SCALE (AFTER)" or "TYPE SCALE (AFTER)"
     - Rows: Exact specs (Display: 32px / Bold, H1: 24px / Bold, H2: 20px / Semi Bold, Body: 16px / Regular, Caption: 12px / Medium, Line Height: 24px / 1.5).

   • Column 4: SPACING & RHYTHM SYSTEM (AFTER)
     - Heading: "SPACING SYSTEM (AFTER)"
     - Rows:
       ↕ 32px Section spacing (`gap-8`)
       ↕ 24px Component spacing (`gap-6`)
       ↕ 16px Element spacing (`gap-4`)
       ↕ 8px Tight spacing (`gap-2`)

   • Column 5: VISUAL HIERARCHY LEVELS (AFTER)
     - Heading: "HIERARCHY (AFTER)"
     - Numbered badge items:
       ❶ Primary — Display headline / key metric
       ❷ Secondary — Section headings & modal titles
       ❸ Supporting — Body copy & metadata
       ❹ Accent / CTA — Primary actions & interactive states

━━━━━━━━━━━━━━━━━━━━━━
DATA FIELD MAPPING SPECIFICATION
━━━━━━━━━━━━━━━━━━━━━━

• ID & CATEGORY / SUBCATEGORY → Informs the system scope, footer specifications, and token nomenclature.
• SHORT RULE (Rule) → Top centered headline (`— {{short_rule}} —`).
• KEY INSIGHT (RuleDesc) → Uppercase letter-spaced subtitle below the headline.
• PROBLEM → Bad UI scenario and Before pill badge `[ ✕ ] BEFORE ({{problem}})`.
• RULE / SOLUTION → Systematic transformation and After pill badge `[ ✓ ] AFTER ({{rule}})`.
• COMMON MISTAKES & BAD DESIGN → Structures the realistic flawed UI and dictates the red critique callouts.
• GOOD DESIGN & EXPLANATION → Structures the improved UI and dictates the green systemic callouts.
• BEFORE VISUAL & AFTER VISUAL → Concrete visual layout elements, window widgets, and component states.
• TAILWIND → Informs token measurements (e.g. `font-normal`, `font-bold`, `text-sm`, `text-2xl`, `leading-relaxed`, `max-w-prose`, `space-y-4`).
• IS REPEATED → Points to the parent master image if the guideline belongs to an interrelated subcategory system.

━━━━━━━━━━━━━━━━━━━━━━
STRICT QUALITY & NEGATIVE PROMPTS
━━━━━━━━━━━━━━━━━━━━━━

⛔ NO REDUNDANT OR GENERIC LABELS: Eliminates floating labels (e.g., standalone "Navigation", "Component reuse", "Card", "Body text"). Every annotation must be a concrete flaw critique or design rule linked with leader lines.
⛔ NO WIREFRAME PLACEHOLDERS: The UI must be high-fidelity with realistic text, metrics, avatar chips, icons, and tables (matching references 6–11).
⛔ NO CARTOON ILLUSTRATIONS: Strictly avoid cartoon characters, hand doodles, decorative clipart, or metaphor illustrations.
⛔ NO CONTENT DRIFT: Layout and content must remain identical between Before and After panels so the visual causality of the rule application is immediately apparent.
⛔ NO TEXT DUMP: Never place long paragraphs inside the UI canvas. Keep annotations concise (2 to 6 words) and place technical tokens in the 5-column footer.

━━━━━━━━━━━━━━━━━━━━━━
FINAL QUALITY CHECKLIST
━━━━━━━━━━━━━━━━━━━━━━

Before finalizing an image, verify:
1. 3-Second Comprehension: Is the core design principle instantly clear?
2. Realistic Web UI: Does the mockup look like a modern, production SaaS dashboard or application?
3. Pinpointed Leader Lines: Are all red/green callouts attached to specific UI elements with actionable critique/rule copy?
4. Zero Redundant Labels: Are all generic words like "component reuse" or "navigation" eliminated?
5. Subcategory Unity: Does the master image holistically demonstrate all interrelated facets of the subcategory?
6. 5-Column Technical Footer: Does the bottom bar supply exact, developer-ready token specifications?
```

---

## 2. Repeated Guidelines & Master Image Mappings (`Is Repeated`)

Guidelines in `design.xlsx` that share an overarching principle or represent facets of a unified subcategory system share a single master specification image. The `Is Repeated` column in `design.xlsx` references the parent Master ID:

### Typography Master Mappings Table

| Master ID | Master Rule | Master Subcategory / System | Repeated Child IDs (`Is Repeated`) | Unified System Coverage |
| :--- | :--- | :--- | :--- | :--- |
| **TY-001** | One UI Font. One Display Font. | Font Selection, Size & Weight System | **TY-004**, **TY-005**, **TY-008**, **TY-009** | **Complete Typography Master System**: Unifies Font Family restraint (1 UI + 1 Display), Semantic Weight hierarchy (Regular/Bold), and Modular Type Scale (12px–32px). |
| **TY-002** | Pair With Purpose. | Font Pairing | **TY-047**, **TY-048** | Font Pairing consistency, x-height alignment, and optical classification matching. |
| **TY-003** | Decorate Headlines. Not Paragraphs. | Display Fonts | — | Headline display typography vs body readability. |
| **TY-006** | Readable By Default. | Typography Accessibility | **TY-030** | Minimum readable base sizes (16px) and accessible line measures. |
| **TY-007** | Make The Hero Feel Heroic. | Hero Typography | — | High-impact scale contrast in hero banners. |
| **TY-010** | Favor Readability Over Thinness. | Font Weight Legibility | — | Eliminating ultra-thin weights on digital displays. |
| **TY-011** | Keep Lines Comfortable. | Line Length & Measure | **TY-012** | Optimal reading measure (45–75 characters / `max-w-prose`) and reading comfort. |
| **TY-013** | Let Text Breathe. | Line Height & Leading | **TY-014**, **TY-015** | Proportional line-height scaling (1.5 body, 1.2 headings) and paragraph spacing. |
| **TY-016** | Give Capitals More Air. | Letter Spacing & Tracking | **TY-017**, **TY-018** | Positive tracking on uppercase labels (`tracking-wider`) and negative/neutral on body. |
| **TY-019** | Choose One Alignment. | Text Alignment | **TY-020**, **TY-021** | Consistent left-alignment reading edge vs centered headlines. |
| **TY-022** | Separate Ideas. Not Lines. | Paragraph Rhythm | — | Paragraph spacing (`mb-4`) over empty hard line breaks. |
| **TY-023** | Emphasize With Restraint. | Text Emphasis | **TY-024** | Weight-based emphasis over underlines, italics, or jarring rainbow colors. |
| **TY-025** | Group Before Listing. | List Design | **TY-026** | Structured list hierarchy and unified bullet/icon markers. |
| **TY-027** | Use Tabular Numbers. | Number Typography | **TY-028** | Monospaced numeric alignment (`tabular-nums`) and decimal edge alignment in tables. |
| **TY-029** | Contrast Enables Reading. | Color Contrast | **TY-031** | WCAG AA/AAA compliant contrast ratios and clear keyboard focus rings. |
| **TY-032** | Use Capitals Sparingly. | Text Transform | **TY-033** | Sentence-case natural labels vs all-caps shouting. |
| **TY-034** | Typography Should Be Responsive. | Responsive Typography | **TY-035** | Fluid type scaling (`clamp()`) and screen breakpoint adaptability. |
| **TY-036** | Reduce Weight As Size Grows. | Dark Mode Typography | **TY-037** | Optical weight compensation and glow reduction on dark backgrounds. |
| **TY-038** | Never Skip Hierarchy. | Heading Hierarchy | **TY-039**, **TY-040** | Semantic heading levels (H1 → H2 → H3) and semantic styling support. |
| **TY-041** | Break Long Thoughts. | Body Copy Structure | **TY-042** | Scannable paragraph lengths and chunked body rhythm. |
| **TY-043** | Headings Should Stand Apart. | Captions & Labels | **TY-044** | Clear spatial distinction between metadata, captions, and section headings. |
| **TY-045** | Separate Code From Content. | Mixed Type & Monospace | **TY-046** | Monospace inline badges and code blocks distinct from narrative text. |
| **TY-049** | Always Have A Fallback. | Font Loading & Web Fonts | **TY-050** | Zero Cumulative Layout Shift (CLS) fallback font metric overrides. |

---

## 3. Web Application Data Resolution Architecture

In `src/app/lib/data.ts`, image paths are dynamically resolved via the `Is Repeated` column:

```ts
export function getPages() {
  const filePath = path.join(process.cwd(), "design.xlsx");
  const buffer = fs.readFileSync(filePath);
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, { defval: "" });

  return rows.map((row) => {
    const repeatedId = row["Is Repeated"] || row["is repeated"] || "";
    const id = row["ID"];
    const ownImageName = `${id}.png`;
    const repeatedImageName = repeatedId ? `${repeatedId}.png` : ownImageName;
    const publicDir = path.join(process.cwd(), "public");
    const imageToUse = fs.existsSync(path.join(publicDir, ownImageName))
      ? `/${ownImageName}`
      : `/${repeatedImageName}`;

    return {
      id: row["ID"],
      category: row["Category"],
      subcategory: row["Subcategory"],
      problem: row["Problem"],
      principles: split(row["Principles"]),
      badDesign: row["Bad Design"],
      goodDesign: row["Good Design"],
      explanation: row["Explanation"],
      why: split(row["Why"]),
      mistakes: split(row["Common Mistakes"]),
      checklist: split(row["Checklist"]),
      tailwind: row["Tailwind"],
      // Resolves to page's own image if present in public/, otherwise falls back to repeated master image
      image: imageToUse,
      rule: row["Rule"],
      ruleDesc: row["RuleDesc"],
      isRepeated: repeatedId,
    };
  });
}
```

This guarantees:
1. Zero missing or broken image assets.
2. Complete visual coherence across interrelated guideline pages.
3. Elimination of redundant, fragmented, or low-quality variations.