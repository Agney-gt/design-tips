# Content & Design Workflow

This repository contains a Next.js application with page definitions, content, and supporting assets. Follow the steps below to review, improve, and standardize the project.

## Getting Started

### 1. Fork the repository

Fork this repository into your own GitHub account.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

---

# Page Review Workflow

Review every page sequentially by navigating through the IDs.

Start with:

```
http://localhost:3000/TY-001
```

Continue until:

```
http://localhost:3000/CP-100
```

Go through every page in order without skipping IDs.

---

# Tasks for Every Page

## 1. Review Design Data

Open `design.xlsx`.

- Process rows sequentially.
- The first row has already been completed and can be used as a reference.
- Match each row with the corresponding page.

---

## 2. Improve the Copy

Use the guidance in:

```
content-tone-style.md
```

For each page:

- Improve only **1–2 content fields**.
- Preserve the original meaning.
- Make the copy clearer, more engaging, and more user-friendly.
- Keep the overall tone consistent with the document guidelines.

---

## 3. Add a Tailwind Snippet

Use:

```
tailwind-code-guidelines.md
```

Add a small, relevant Tailwind component that enhances the page.

Examples include:

- Section layout
- Card
- Callout
- Stats block
- Hero variation
- Timeline
- CTA section
- Feature grid

Keep snippets:

- Reusable
- Responsive
- Consistent with existing styling
- Minimal and production-ready

---

## 4. Add an Image Generation Prompt

Use:

```
image-generation-prompt.md
```

Generate one relevant prompt for the page.

The prompt should:

- Match the page context
- Follow the established visual style
- Be descriptive enough for image generation
- Avoid repeating previous prompts

---

# Miscellaneous Cleanup

## 5. Standardize Principle Tags

Use **Pandas** to automate cleanup.

Goals:

- Ensure every Principle tag starts with an uppercase letter.
- Detect duplicate tags after normalization.
- Produce a mapping of:
  - Original tag
  - Normalized tag
- Perform bulk find-and-replace using the normalized values.

Suggested workflow:

1. Load the data with Pandas.
2. Normalize capitalization.
3. Trim whitespace.
4. Detect duplicates after normalization.
5. Export a review table.
6. Apply replacements in bulk.

---

## 6. Standardize Delimiters and Bullet Lists

Review `data.ts`.

### Delimiter

The split function should consistently use:

```ts
";";
```

instead of:

```ts
",";
```

for all multi-value fields.

### Bullet Consistency

Identify fields with inconsistent list formatting, such as:

- commas
- semicolons
- hyphens
- mixed delimiters
- inconsistent spacing

Normalize them into the project's standard format before splitting.

---
