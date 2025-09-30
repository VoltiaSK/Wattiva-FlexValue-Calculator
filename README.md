# Wattiva EV Flexibility Earnings Calculator

A web-based calculator to estimate the potential annual earnings for electric vehicle (EV) owners who participate in energy flexibility markets with Wattiva.

**Live Demo:** [Link to live demo]

## Features

*   **Simple & Advanced Modes:** Choose between a quick estimate or a detailed calculation.
*   **Location-Based Calculations:** Market data for different regions (Slovakia, Europe North & East).
*   **Detailed Earnings Breakdown:** See a breakdown of earnings from bill savings and market rewards.
*   **CO2 Savings Estimation:** Understand the environmental impact of smart charging.
*   **Interactive UI:** User-friendly interface with charts and graphs to visualize the results.
*   **Responsive Design:** Works on all screen sizes.

## Technologies Used

*   **Framework:** [Next.js](https://nextjs.org/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Charting:** [Recharts](https://recharts.org/)
*   **Form Management:** [React Hook Form](https://react-hook-form.com/)
*   **Schema Validation:** [Zod](https://zod.dev/)

## Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (version 18 or higher)
*   [pnpm](https://pnpm.io/) (or npm/yarn)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/wattiva-calculator.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd wattiva-calculator
    ```
3.  Install the dependencies:
    ```bash
    pnpm install
    ```

### Running the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Screenshots

*(Add screenshots of the application here)*

## Calculation Logic

The calculator uses a simplified model to estimate earnings based on several factors:

*   **User Inputs:** Location, charger power, driving habits, etc.
*   **Market Data:** Hardcoded data for different regions, including electricity tariffs, grid service prices, and event probabilities.
*   **Calculation Engine:** The core logic in `lib/calculation-engine.ts` calculates:
    *   **Bill Savings:** By shifting charging to off-peak hours.
    *   **Market Rewards:** From participating in grid services (e.g., frequency response).
    *   **CO2 Savings:** By aligning charging with periods of high renewable energy generation.

## Future Improvements

*   **More Regions:** Add market data for more countries and regions.
*   **Real-time Data:** Integrate with an API to fetch real-time market data.
*   **User Accounts:** Allow users to save their calculations and track their earnings over time.
*   **More Advanced Parameters:** Add more detailed inputs for even more accurate calculations.
