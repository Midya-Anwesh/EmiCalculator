# Loan EMI Calculator

A clean, mobile-first web app that calculates the **monthly EMI** and **total interest** for a loan. Enter the loan amount, annual interest rate and tenure, and get the result instantly, formatted in Indian Rupees (₹).

<!-- Add your live link and a screenshot here once deployed:
**Live demo:** https://your-app.vercel.app
![Screenshot](./screenshot.png)
-->

## Features

- Calculates monthly EMI and total interest payable
- Tenure can be entered in years, months, or both
- Form validation with clear, field-level error messages
- Currency formatting with `en-IN` locale (₹ with lakh/crore grouping)
- Responsive layout, tested down to 320 px wide screens
- Number inputs without browser spinner arrows

## Tech Stack

| Area       | Tools                                            |
| ---------- | ------------------------------------------------ |
| UI         | React 19, TypeScript                             |
| Build tool | Vite 8                                           |
| Styling    | Tailwind CSS v4 (with custom `@utility` classes) |
| Forms      | React Hook Form                                  |
| Validation | Yup via `@hookform/resolvers`                    |
| Routing    | React Router v7                                  |
| Linting    | Oxlint                                           |

## How the EMI is calculated

$$
\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}
$$

$$
\text{Total interest} = (\text{EMI} \times n) - P
$$

- `P` = loan amount (principal)
- `r` = monthly interest rate = annual rate ÷ 12 ÷ 100
- `n` = total tenure in months = (years × 12) + months

## Input Constraints

All limits live in [`src/constants/limits.ts`](./src/constants/limits.ts) and are enforced by the Yup schema in [`src/validation/emiParamSchema.ts`](./src/validation/emiParamSchema.ts).

| Field                     | Required       | Minimum | Maximum       | Type    |
| ------------------------- | -------------- | ------- | ------------- | ------- |
| Loan Amount               | Yes            | 1       | 1,000,000,000 | Number  |
| Rate of Interest (% p.a.) | Yes            | 1       | 30            | Number  |
| Tenure (Years)            | One of the two | 1       | 30            | Integer |
| Tenure (Months)           | One of the two | 1       | 11            | Integer |

**Tenure rules**

- At least one of **Tenure (Years)** or **Tenure (Months)** must be filled in.
- If you want an exact number of years, leave months blank (and vice versa). `0` is not accepted in either field because the minimum is 1.
- A cleared field is treated as empty, not invalid, so clearing an optional tenure field while the other is filled shows no error.
- Maximum total tenure is 30 years and 11 months.

## Known Limitations

- **Currency is fixed to INR.** The formatter defaults to `en-IN` and `INR`; there is no currency selector.
- **Fixed-rate loans only.** The calculator assumes a constant interest rate for the full tenure, with monthly compounding. Floating rates, prepayments, processing fees and moratorium periods are not modelled.
- **No amortization schedule.** Only the monthly EMI and total interest are shown.
- **Results are estimates.** Banks may round differently or apply extra charges, so the figures can differ slightly from a lender's quote.
- **No persistence.** Inputs and results are not saved between page reloads.
- **Interest-free loans (0%) are not supported.** The minimum rate is 1%, because the standard EMI formula divides by zero at 0%.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19 or newer (a current LTS release is recommended)
- npm (bundled with Node.js)

### Installation

```bash
git clone https://github.com/Midya-Anwesh/EmiCalculator.git
cd EmiCalculator
npm install
```

### Run locally

```bash
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

### Available scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload         |
| `npm run build`   | Type-check with `tsc -b` and build for production |
| `npm run preview` | Preview the production build locally              |
| `npm run lint`    | Lint the project with Oxlint                      |

## Project Structure

```
src/
├── components/common/   # Reusable form components (AppInput)
├── constants/           # Input limits and validation messages
├── pages/emiCalculator/ # EMI calculator page
├── routes/              # Route definitions
├── types/               # Shared TypeScript types
├── utils/               # Currency formatting and rounding helpers
├── validation/          # Yup validation schema
├── App.tsx              # Router setup
├── main.tsx             # App entry point
└── index.css            # Tailwind import and custom utilities
```

## Deployment

The app is a static Vite build, so it deploys directly to Vercel, Netlify or GitHub Pages. For Vercel or Netlify, import the GitHub repo and use the auto-detected settings (build command `npm run build`, output directory `dist`).

## License

This project is for learning and portfolio purposes. Add a license file (for example MIT) if you want others to reuse it.
