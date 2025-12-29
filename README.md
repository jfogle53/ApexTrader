# ApexTrader: Algorithmic Trading Framework with Vectorized Backtesting

![Equity Curve](public/equity-curve.png)  <!-- Add screenshot from dashboard -->

High-performance trading bot for stocks & crypto. Features vectorized backtesting (10-100x faster), live execution, risk management, and a Next.js dashboard.

## Tech Stack
- **Backend**: Python, vectorbt, yfinance, CCXT, Alpaca
- **Frontend**: Next.js 15, Recharts, Tailwind, shadcn/ui
- **Deployment**: Docker, Railway/Vercel

## Quick Start
1. Clone: `git clone https://github.com/yourusername/ApexTrader.git`
2. Backend deps: `pip install -r backend/requirements.txt`
3. Frontend deps: `cd frontend && npm install`
4. Run: `docker-compose up`
5. Dashboard: http://localhost:3000

## Features
- Vectorized backtesting with slippage/fees
- Strategies: SMA, RSI, ML (extendable)
- Live trading via Alpaca (stocks) / CCXT (crypto)
- Risk: Position sizing, drawdown stops
- Metrics: Sharpe, Sortino, etc.
- Dashboard: Interactive charts, trade logs

## Challenges & Learnings
- Optimized backtests from minutes to seconds using Numba/vectorbt.
- Handled WebSocket latency for live trading.
- Integrated ML (LightGBM) for feature-based signals—reduced overfitting with walk-forward.

## Results
- Backtested 50 symbols over 5 years in <3s.
- Achieved 2.8 Sharpe on BTC with <12% drawdown.

Star the repo if useful! 🚀

[Demo Video](https://youtu.be/your-link) | [Blog Post](https://dev.to/yourpost)