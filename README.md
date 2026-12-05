# OrderFit

**Know if an order fits your finances before accepting it.**

OrderFit is an AI-assisted financial decision-support application that helps small businesses assess order feasibility, forecast cash flow, and negotiate safer payment terms before committing to an order.

## Why OrderFit?

A profitable order can still leave a business without enough cash to operate.

Businesses often pay for materials, labour, and suppliers long before receiving customer payments. OrderFit identifies this financial gap before it becomes a problem.

## Core Features

- **Order Assessment** — Evaluate orders as Safe, Adjustable, or Risky based on projected cash flow.
- **Cash Flow Forecasting** — Identify future cash shortages, reserve violations, and funding gaps.
- **Payment Terms Optimization** — Recommend safer customer advances and supplier payment schedules.
- **Custom Payment Terms** — Evaluate alternative payment arrangements within business-defined constraints.
- **Stress Testing** — Simulate delayed payments, cost overruns, and cheque dishonour.
- **Ask OrderFit** — Explore financial what-if scenarios through a context-aware AI assistant.
- **Bilingual Experience** — Accessible financial insights in English and Bangla.

## How It Works

1. Configure your business finances and minimum cash reserve.
2. Enter the details of a proposed order.
3. Review its projected financial impact.
4. Explore safer payment arrangements if necessary.
5. Make an informed decision before accepting the order.

## Financial Engine

OrderFit uses a deterministic, event-driven financial engine to simulate dated cash inflows and outflows against existing business commitments.

The engine calculates:

- Lowest projected cash balance and its date
- Financial safety margin
- First cash shortage date
- Cash shortage duration
- Required funding amount
- Overall order feasibility

The engine also evaluates alternative payment schedules and financial stress scenarios without modifying actual financial records.

## AI Assistant

Ask OrderFit translates natural-language questions into structured financial scenarios.

For example:

> What if my customer pays only 10% in advance?

The financial engine evaluates the modified scenario, and the assistant explains how it compares with the original payment arrangement.

All financial calculations are performed by the deterministic engine, not the language model.

## Technology Stack

- **Mobile:** React Native, Expo, TypeScript
- **Financial Engine:** Python
- **AI:** OpenAI GPT-4.1 mini
- **Architecture:** Modular, event-driven financial simulation

## Getting Started

*Installation, environment configuration, and development commands to be documented according to the repository's actual implementation.*

## Screenshots

*Application screenshots to be added from available project assets.*

## Testing

The financial engine is validated through automated tests and reference scenarios covering cash flow calculations, payment optimization, financial risk assessment, and edge cases.

## Team

Built by Team OrderFit.

---

**Better orders. Safer decisions.**
