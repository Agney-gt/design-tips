# Tailwind CSS Code Generation Guidelines

## Goal

Generate Tailwind examples that teach _why_ each utility exists, not merely _how_ to recreate the UI.

The reader should understand the design principle by reading the code.

---

## 1. Prefer Semantic Utilities

Prefer utilities whose names communicate intent.

Good

```html
<h1 class="text-5xl font-bold"></h1>
```

```html
<h2 class="text-3xl font-semibold"></h2>
```

```html
<p class="text-base"></p>
```

Avoid

```html
<h1 class="text-[47px] font-[730]"></h1>
```

unless an arbitrary value is absolutely required.

---

## 2. Explain Non-Obvious Utilities

Whenever a utility name is not self-explanatory, add a short comment describing what it controls.

Good

```html
<!-- Comfortable reading line height -->
<p class="text-base leading-7"></p>
```

```html
<!-- Horizontal spacing between children -->
<div class="flex gap-6"></div>
```

```html
<!-- Rounded corners -->
<div class="rounded-2xl"></div>
```

```html
<!-- Soft shadow for elevation -->
<div class="shadow-md"></div>
```

Do not explain utilities whose names are already obvious.

Avoid

```html
<!-- Bold text -->
font-bold
```

```html
<!-- Large text -->
text-5xl
```

---

## 3. Explain the Design Decision

Comments should describe the reason for the class, not repeat its name.

Good

```html
<!-- Comfortable reading -->
<p class="leading-7"></p>
```

Better than

```html
<!-- Sets line height -->
<p class="leading-7"></p>
```

Good

```html
<!-- Clear visual separation -->
<div class="border-b"></div>
```

Good

```html
<!-- Extra emphasis for primary heading -->
<h1 class="text-5xl"></h1>
```

---

## 4. Use Comments to Teach Best Practices

Show preferred patterns alongside common mistakes.

Example

```html
<!-- Avoid arbitrary font sizes -->
<!-- ❌ text-[17px] -->
<!-- ✅ text-base -->

<p class="text-base"></p>
```

Example

```html
<!-- Use semantic spacing -->
<!-- ❌ mt-[22px] -->
<!-- ✅ mt-6 -->

<div class="mt-6"></div>
```

---

## 5. Prefer the Design System

Examples should reinforce reusable scales.

Prefer

```html
text-sm text-base text-lg text-xl text-2xl
```

instead of

```html
text-[15px] text-[19px]
```

Prefer

```html
p-4 p-6 p-8
```

instead of

```html
p-[22px]
```

---

## 6. Keep Examples Small

Each snippet should demonstrate one idea.

Good

```html
<!-- Primary page heading -->
<h1 class="text-5xl font-bold"></h1>
```

Good

```html
<!-- Secondary section heading -->
<h2 class="text-3xl font-semibold"></h2>
```

Avoid combining unrelated concepts into one snippet.

---

## 7. Use Meaningful Comments

Comments should describe the visual role.

Examples

```html
<!-- Primary interface font -->
<body class="font-sans"></body>
```

```html
<!-- Display font for marketing -->
<h1 class="font-serif"></h1>
```

```html
<!-- Comfortable reading -->
<p class="leading-7"></p>
```

```html
<!-- Rounded cards -->
<div class="rounded-2xl"></div>
```

```html
<!-- Consistent spacing between items -->
<ul class="space-y-4"></ul>
```

```html
<!-- Separate content from edges -->
<div class="p-8"></div>
```

---

## 8. Prefer Recognizable Patterns

Show combinations developers will actually reuse.

Good

```html
<!-- Card -->
<div class="rounded-2xl border bg-white p-8 shadow-sm"></div>
```

Good

```html
<!-- Primary CTA -->
<button
  class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
></button>
```

Good

```html
<!-- Responsive content container -->
<main class="mx-auto max-w-5xl px-8"></main>
```

---

## 9. Order Utilities by Meaning

Arrange classes from broad structure to fine styling.

Preferred

```html
rounded-2xl border bg-white p-8 shadow-sm
```

instead of

```html
shadow-sm p-8 rounded-2xl bg-white border
```

Suggested order:

1. Layout (`flex`, `grid`, `block`)
2. Position (`relative`, `absolute`)
3. Size (`w-*`, `h-*`, `max-w-*`)
4. Spacing (`p-*`, `m-*`, `gap-*`)
5. Typography (`text-*`, `font-*`, `leading-*`)
6. Colors (`bg-*`, `text-*`, `border-*`)
7. Borders & Radius
8. Shadows & Effects
9. Animation & Transforms

---

## 10. Every Example Should Teach Something

A code block should communicate at least one reusable Tailwind pattern.

Instead of merely showing:

```html
<p class="text-base leading-7"></p>
```

teach the pattern:

```html
<!-- Use Tailwind's typography scale -->
<!-- ❌ text-[17px] -->
<!-- ✅ text-base -->

<!-- Comfortable reading line height -->
<p class="text-base leading-7"></p>
```

Every snippet should leave the reader with a principle they can apply elsewhere, not just a solution to the current example.
