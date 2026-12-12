# Frontend Mentor - Mortgage repayment calculator solution

This is a solution to the [Mortgage repayment calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Component breakdown](#component-breakdown)
  - [State and validation](#state-and-validation)
  - [The maths](#the-maths)
  - [How the CSS is organised](#how-the-css-is-organised)
  - [Keyboard and screen reader behaviour](#keyboard-and-screen-reader-behaviour)
  - [Where I changed the design](#where-i-changed-the-design)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A mortgage calculator: enter the amount, term, interest rate and mortgage type, and see the monthly and total repayments. Built in React as the third project of Frontend Mentor's JavaScript frameworks and libraries path, the one about forms. The inputs are controlled, validation is my own pure function, and the maths is a separate, tested module.

### The challenge

Users should be able to:

- Input mortgage information and see monthly repayment and total repayment amounts after submitting the form
- See form validation messages if any field is incomplete
- Complete the form only using their keyboard (see [Keyboard and screen reader behaviour](#keyboard-and-screen-reader-behaviour))
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![The calculator at 1440px: on the left a white form titled "Mortgage Calculator" with £300,000, 25 years, 5.25% and Repayment selected; on the right a dark navy panel headed "Your results" showing monthly repayments of £1,797.74 in large lime text and a total of £539,322.94](./screenshots/desktop.jpg)

<img src="./screenshots/mobile.jpg" alt="The form on a 375px phone after submitting it empty: every field has a red border, its £, years or % unit turns red, and 'This field is required' appears under each field and under the mortgage type options" width="375">

### Links

- Solution URL: [My solution on Frontend Mentor](https://www.frontendmentor.io/solutions/mortgage-calculator-in-react-ts-controlled-inputs-own-validation-cTnxmImBjC)
- Repository URL: [github.com/Avi-E-Koenig/mortgage-repayment-calculator](https://github.com/Avi-E-Koenig/mortgage-repayment-calculator)
- Live Site URL: [avi-e-koenig.github.io/mortgage-repayment-calculator](https://avi-e-koenig.github.io/mortgage-repayment-calculator/)

## My process

Colours, type presets, spacing and radii come from the Figma file's variables. The build was pixel-compared with the Figma frames at 375px, 768px and 1440px, in the empty, completed and error states.

### Built with

- React 19 and TypeScript (strict), scaffolded with Vite's `react-ts` template
- Controlled inputs and `useState` (no form or validation library)
- Plain CSS: one stylesheet imported per component, BEM class names, design tokens as custom properties
- `Intl.NumberFormat` for the pounds and the thousands separators
- Vitest and Testing Library (23 tests: the maths, formatting, validation, and the form and results flows through the whole app)
- oxlint, Stylelint (standard config) and Prettier
- Plus Jakarta Sans, self-hosted as one variable font
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

```bash
npm ci
npm run dev      # Vite dev server
npm test         # Vitest
npm run build    # tsc -b, then vite build into dist/
```

### Component breakdown

```text
App                          <main>; owns values, errors and the result
├─ CalculatorForm            title, Clear All, the fields, Calculate; moves focus on errors
│  ├─ NumberField ×3         label, £ prefix or years/% suffix, input, error
│  └─ MortgageTypeField      fieldset of two native radios, error
└─ Results                   dark panel + the status line for screen readers
   ├─ EmptyResults           illustration + "Results shown here"
   └─ ResultsSummary         "Your results", monthly and total in a <dl>
```

- **`NumberField` is used three times** with different props (`affix="£" affixPosition="prefix"`, `"years"`/`"%"` as suffixes), so the field box, its states and its error markup exist once.
- **Pure modules do the work:** [`src/mortgage.ts`](./src/mortgage.ts) (repayments), [`src/validation.ts`](./src/validation.ts) (form text → errors or a typed `Mortgage`) and [`src/format.ts`](./src/format.ts) (pounds, thousands). The components only render and forward events.

### State and validation

The path's forms article recommends starting with controlled inputs and your own validation before reaching for a library, and not shouting at the user. So:

- **Three small pieces of state in `App`:** `values` (the text typed in each field, plus the chosen type), `errors` (one message per invalid field) and `result` (the last calculation, or `null`). Nothing derived is stored.
- **Values stay strings** while the user types; `validate()` turns them into numbers only on submit. That keeps "300,000", a half-typed "5." or an empty field as what the user actually sees.
- **No errors before the first submit**, and no validate-as-you-type. Calculate runs `validate()`; editing a field then removes only that field's error.
- **Rules:** every field is required; amount and term must be above 0 and the term at least 1 month (the maths works in whole months); the rate must be from 0 to 100 (0% is valid and splits the loan evenly); anything that isn't a finite number (including "Infinity", which `Number()` accepts) gets "Enter a number". The design only shows "This field is required", so the other messages follow its wording style.
- **An invalid submit clears the old result**, so the panel never shows figures for values that are no longer on screen. Clear All resets values, errors and result.

### The maths

With the monthly rate `r = rate / 100 / 12` and `n = years × 12` months:

- **Repayment:** `M = P·r(1+r)^n / ((1+r)^n − 1)`, total `M·n`. £300,000 over 25 years at 5.25% gives the design's £1,797.74 and £539,322.94, and a test pins both.
- **Interest only:** each month pays the interest, `P·r` (£1,312.50 for the same loan). The loan itself is still owed at the end of the term, so the total is `P·r·n + P`.
- **0%:** the formula divides by zero, so the loan is split evenly over the months.

### How the CSS is organised

- [`src/styles/global.css`](./src/styles/global.css): the `@font-face`, every design token, a small reset, the focus ring, `.visually-hidden` and reduced motion.
- Each component imports its own stylesheet, named with BEM after the component (`.number-field__affix`, `.mortgage-type__option`, `.results-summary__monthly`).
- Mobile first. At 40em (640px) the card gets its radius and page margin, the term and rate sit side by side and Clear All moves next to the title (Figma's tablet frame). At 60em (960px) the results move beside the form, with the 80px bottom-left curve.
- **Field states are CSS only:** `:hover` and `:focus-within` on the box, and a `--invalid` modifier from React. The invalid rules also cover hover and focus, so a field still reads as invalid when the submit moves focus into it.
- **The radios are native inputs** drawn with `appearance: none` and a `::before` dot; the option's border and tint come from `:has(:checked)`.

### Keyboard and screen reader behaviour

- **Native controls only:** a real `<form>` (Enter in any field submits), text inputs with `inputMode="decimal"` for the phone keypad, and radios in a `<fieldset>` with a `<legend>`, so arrow keys move between Repayment and Interest Only.
- **After a failed submit, focus goes to the first invalid field.** Its name, "invalid" and the message are read together, because the message is linked with `aria-describedby` and the field has `aria-invalid`. Errors aren't in a live region, so nothing interrupts the user while they fix them.
- **The unit is part of each field's description** ("Mortgage Amount, £"), so screen reader users hear what the number means.
- **New results are announced:** focus stays on the Calculate button, so a polite `role="status"` line (present from page load) reads out "Your monthly repayments: £1,797.74. Total you'll repay over the term: £539,322.94."
- **Clear All is a `<button>`**, not a link: it does something on the page and goes nowhere. The same status line then says "Form cleared", so the vanished values and figures aren't a silent change; the message goes away once a field is edited.

### Where I changed the design

Every text colour in the design passes WCAG AA. Two non-text states don't reach the 3:1 that WCAG 1.4.11 asks for, so I kept the design's colours and added to them:

| Element          | Design                             | Ratio  | Change                                            |
| ---------------- | ---------------------------------- | ------ | ------------------------------------------------- |
| Focus on a field | lime border on white               | 1.49:1 | lime kept, plus a 2px slate-900 outline (13.75:1) |
| Checked radio    | lime ring and dot on the lime tint | 1.40:1 | lime ring kept, dot drawn in slate-900            |

The radio options get the same outline when focused.

### Decisions the design left open

- **The amount shows thousands separators.** The design displays "300,000", which a `type="number"` input can't. The field is a text input; separators are added when you leave it, not while typing, so the caret never jumps.
- **Interest-only total includes the loan** (see [The maths](#the-maths)): "Total you'll repay over the term" should include paying the loan back.
- **Results are shown in pounds with pence**, like the design.

### What tripped me up

**Leaving an empty field cleared its error.** The amount groups its thousands on blur by calling the same `onChange` as typing, and `onChange` removes that field's error. So after a failed submit, tabbing out of the still-empty amount made its error disappear. The blur handler now only updates the value when the grouping actually changes it, and a test (submit, Tab away, error still there) failed before the fix.

**The years field was 23px wider than its column on phones.** An `<input>` has an intrinsic width (from `size="20"`), and a flex item's minimum size counts it, so the box grew past its grid column. `width: 0` with `flex: 1` lets the box decide the width.

**The figures sat 4px low.** Figma draws the results box's 4px lime top border inside its 32px padding, CSS adds it outside, so the top padding is `calc(32px - 4px)`.

### What I learned

**Validation is easiest as a pure function from form text to either errors or a typed object.** The component code then has one `if`, and every rule is tested without rendering anything:

```ts
const { errors: newErrors, mortgage } = validate(values);
setErrors(newErrors);
setResult(mortgage ? calculateRepayments(mortgage) : null);
```

**Focus management on submit needs refs, but only in one place.** `App` owns the state; `CalculatorForm` owns the inputs' refs and the field order, so moving focus to the first invalid field stays out of `App`.

### Checks

- Pixel comparison with the Figma frames: completed 1.6% of pixels differ at 1440px, 2.9% at 768px, 5.4% at 375px; empty 1.3% / 2.7% / 4.9%; error state 1.7% (1440px). Most of what's left is text anti-aliasing and the slate dot in the checked radio.
- axe-core (WCAG 2.2 A/AA): no violations at 375px and 1440px, in the empty, error and completed states.
- A sweep in Chromium, Firefox and WebKit from 320px to 1920px, landscape phones, 200% and 400% zoom, and 200% text: no overflow.
- Lighthouse on the live site: 100 in performance, accessibility, best practices and SEO on mobile (LCP 1.8s, layout shift 0) and desktop.
- Keyboard only, in all three engines: submit the empty form with Enter, fix and re-submit (term 0, rate 101), pick the type with Space and the arrow keys, calculate, and Clear All, with a visible focus ring at every step.

### Continued development

- Try the same form with React Hook Form to compare how much code the library removes for four fields, and what it costs in bundle size.
- Let the user choose a repayment period (monthly or weekly) and show an amortisation table, which would make the results panel a real component tree.
- The next path project uses routing (REST Countries): I want to keep the same "pure modules + thin components" structure with data fetching.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the component split, keeping state in `App` with `useState`, the interest-only total, and how to fix the two lime states. Claude imported the Figma file, read the values from it, and drafted the components, styles, tests and this README.
- Scripted checks compared each state with the Figma frames, ran axe-core, swept screen sizes, zoom and text size in three browser engines, and ran the keyboard flow in Chromium, Firefox and WebKit.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
