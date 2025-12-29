import pandas as pd
from polygon import RESTClient
from typing import List, Dict
from datetime import datetime

# Sample list of 100+ top stock symbols (approx S&P 100 as of Dec 2025; update as needed)
DEFAULT_SYMBOLS = [
    "NVDA", "AAPL", "MSFT", "GOOGL", "GOOG", "AMZN", "META", "TSLA", "BRK.B", "LLY",
    "AVGO", "JPM", "UNH", "V", "XOM", "MA", "PG", "JNJ", "COST", "HD",
    "MRK", "ABBV", "WMT", "CVX", "BAC", "KO", "AMD", "PEP", "CRM", "TMO",
    "WFC", "QCOM", "MCD", "CSCO", "DHR", "ABT", "TXN", "GE", "ACN", "PM",
    "IBM", "AMGN", "CAT", "NEE", "INTU", "VZ", "DIS", "GS", "CMCSA", "RTX",
    "PFE", "SPG", "HON", "UNP", "AXP", "INTC", "ETN", "COP", "MS", "LMT",
    "LOW", "ELV", "BKNG", "SYK", "TJX", "UPS", "ADP", "C", "BSX", "MDT",
    "SBUX", "CB", "KLAC", "NKE", "BMY", "GILD", "CI", "DUK", "SO", "MO",
    "ZTS", "FIS", "BA", "CL", "NOW", "SHW", "MMC", "GD", "ITW", "CSX",
    "BDX", "TGT", "FCX", "SLB", "EOG", "MPC", "PSX", "EMR", "USB", "PNC",
    "CMG", "AON", "FDX", "ECL", "APH", "TT", "PCAR", "ROP", "NSC"
]  # 109 symbols for good measure

def download_ohlcv(
    symbols: List[str] = DEFAULT_SYMBOLS,
    start: str = "2020-01-01",
    end: str = datetime.now().strftime("%Y-%m-%d"),
    api_key: str = "UvaSOu5_XiUBzU75k5iBo4NE38KPYLGu",  # Replace with your key or use os.getenv
    multiplier: int = 1,
    timespan: str = "day"  # 'minute', 'hour', 'day', etc.
) -> Dict[str, pd.DataFrame]:
    """
    Download OHLCV data for multiple symbols using Polygon.io.
    Returns a dict of {symbol: DataFrame} with columns: Open, High, Low, Close, Volume.
    """
    client = RESTClient(api_key)
    data = {}
    
    for symbol in symbols:
        try:
            aggs = client.get_aggs(
                ticker=symbol,
                multiplier=multiplier,
                timespan=timespan,
                from_=start,
                to=end,
                limit=50000  # Max per call; paginates automatically if needed
            )
            if aggs:
                df = pd.DataFrame(aggs)
                df = df.rename(columns={
                    "open": "Open",
                    "high": "High",
                    "low": "Low",
                    "close": "Close",
                    "volume": "Volume",
                    "timestamp": "Date"
                })
                df["Date"] = pd.to_datetime(df["Date"], unit="ms")  # Convert ms to datetime
                df = df.set_index("Date")
                df = df[["Open", "High", "Low", "Close", "Volume"]]
                data[symbol] = df
            else:
                print(f"No data for {symbol}")
        except Exception as e:
            print(f"Error fetching {symbol}: {e}")
    
    return data

# Example usage (run in main.py or tests)
if __name__ == "__main__":
    data = download_ohlcv(symbols=DEFAULT_SYMBOLS[:5])  # Test with first 5 to avoid rate limits
    for symbol, df in data.items():
        print(f"{symbol} head:\n{df.head()}")
        df.to_csv(f"{symbol}_ohlcv.csv")  # Save to CSV