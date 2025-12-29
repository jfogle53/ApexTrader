import vectorbt as vbt
import yfinance as yf
import pandas as pd
import numpy as np

class VectorizedBacktester:
    def __init__(self, symbol: str, start: str, end: str):
        self.data = yf.download(symbol, start=start, end=end)
        self.data = self.data[['Open', 'High', 'Low', 'Close', 'Volume']]
        self.entries = pd.Series()
        self.exits = pd.Series()
        self.position_size = 1.0  # Fraction of capital

    def run_strategy(self, strategy_func):
        """Apply strategy function to generate entries/exits."""
        self.entries, self.exits = strategy_func(self.data)
        
        pf = vbt.PF.from_signals(
            self.data['Close'],
            entries=self.entries,
            exits=self.exits,
            size=self.position_size * 100,  # Shares/lots
            freq='D',  # Daily
            fees=0.001,  # 0.1% commission
            slippage=0.0005  # 0.05% slippage
        )
        
        return pf

    def get_metrics(self, pf):
        """Extract key performance metrics."""
        return {
            'Total Return': pf.total_return,
            'Sharpe Ratio': pf.sharpe_ratio,
            'Max Drawdown': pf.max_drawdown,
            'Win Rate': pf.win_rate,
            'Trades': pf.trades.count()
        }

# Example Strategy: SMA Crossover (plug yours in strategies/ dir)
def sma_crossover(data: pd.DataFrame):
    sma_short = vbt.MA.run(data['Close'], window=50)
    sma_long = vbt.MA.run(data['Close'], window=200)
    entries = sma_short.ma_above(sma_long, crossover=True)
    exits = sma_short.ma_below(sma_long, crossover=True)
    return entries, exits

# Sample Run
if __name__ == "__main__":
    bt = VectorizedBacktester('BTC-USD', '2020-01-01', '2025-12-11')
    pf = bt.run_strategy(sma_crossover)
    metrics = bt.get_metrics(pf)
    print(metrics)
    pf.plot().show()  # Equity curve plot