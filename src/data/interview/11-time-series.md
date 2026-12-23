# Time series and forecasting
icon: chart-line
color: #007b91
group: Machine learning
blurb: Trend, seasonality, stationarity, ARIMA, smoothing and honest validation.
why: Interviewers check two things: that you never let the model see the future, and that you beat a simple baseline before reaching for anything clever.

=== components | Trend, seasonality and decomposition | 1
> A time series is a trend, plus repeating patterns, plus noise. Separate them and each becomes easier to understand.
@ A song. The slow build-up is the trend, the chorus that keeps returning is the season, and the crackle on the record is noise.
- **Trend**: long-term direction.
- **Seasonality**: a pattern with a *fixed* period, such as weekly or yearly.
- **Cycle**: ups and downs without a fixed period, such as the economy.
- **Residual**: what is left.

::fig decompose || One series, taken apart.

## Additive or multiplicative?

- **Additive**: $y=T+S+R$. The swings stay the same size.
- **Multiplicative**: $y=T\times S\times R$. The swings grow with the level. Take logs, and it becomes additive.

**Worked example.** Ice-cream sales in December are always 200 below the trend: additive. They are always 20% below: multiplicative.

**STL** is a robust modern decomposition: it copes with outliers and slowly changing seasons.

## First look at any series

Plot it. Check frequency and gaps in the dates. Look for level shifts, outliers, holidays. Plot by weekday or month to see the seasons. **Resample** (daily → weekly) and smooth with a rolling mean to see the trend.

```python
import numpy as np, pandas as pd
t = pd.date_range("2024-01-01", periods=730, freq="D")
y = pd.Series(100 + .05*np.arange(730) + 10*(t.dayofweek >= 5), index=t)
print(y.groupby(y.index.dayofweek).mean().round(1).tolist())   # weekends stand out
print(y.resample("MS").mean().head(2).round(1).tolist())
```
!! Seasonality has a fixed period; a cycle doesn't. Don't call the business cycle seasonal.
!! Missing dates are often just missing *rows*. Reindex to a full calendar before you compute lags.
%% **T + S + R**. If the swings grow, **multiply**, or take logs.
::play forecasting
Q: When do you use a multiplicative model?
A: When seasonal swings grow in proportion to the level: if sales double, so does the size of the December peak. In a plot, the waves fan out. I either use a multiplicative decomposition or take logs, model additively and transform back.
Q: How do you handle missing values in a time series?
A: Never drop them blindly, as that breaks the spacing. Short gaps: carry forward or interpolate. Seasonal data: use the same hour or weekday of nearby periods. Long gaps: a model such as a Kalman smoother, or treat it as a separate period. And I'd ask whether the gap means zero (shop closed) or unknown (sensor failed).
? Airline passengers grow each year, and summer peaks grow in proportion. The right decomposition is
- additive
+ multiplicative
- neither
- cyclic
= The seasonal effect is a percentage of the level.
? A pattern that repeats every 7 days is
+ seasonality
- a cycle
- a trend
- noise
= Its period is fixed and known.

=== stationarity | Stationarity and differencing | 1
> A series is stationary if its behaviour doesn't change over time: same mean, same spread, same rhythm. Classic models need that. Differencing usually provides it.
@ A river that always flows at the same average speed, even if it ripples. You can predict its behaviour. A river in flood changes its rules as you watch.
**Weak stationarity**: constant mean, constant variance, and a covariance that depends only on the *gap* between two times, not on the date.

## Why it matters

To learn from the past, the past has to resemble the future.

## How to check

| Test | Null hypothesis | Stationary if |
|---|---|---|
| **ADF** | has a unit root (not stationary) | p < 0.05 |
| **KPSS** | is stationary | p > 0.05 |

Their null hypotheses are opposites. Use both, and look at the plot.

## How to get there

- Growing variance: log or Box–Cox.
- Trend: first difference, $y'_t=y_t-y_{t-1}$.
- Seasonality: seasonal difference, $y_t-y_{t-12}$ for monthly data.

**Worked example.** 100, 104, 109, 115. Differences: 4, 5, 6. Again: 1, 1. Two rounds were needed, so $d=2$.

## Random walk and white noise

- **White noise**: independent, mean 0. Nothing left to predict. Good residuals look like this.
- **Random walk**: $y_t=y_{t-1}+\epsilon_t$. Not stationary; its difference is white noise. Best forecast: the last value. Share prices are close to it.

```python
import numpy as np
from statsmodels.tsa.stattools import adfuller
rng = np.random.default_rng(0)
walk = rng.normal(size=500).cumsum()
print(round(adfuller(walk)[1], 2), round(adfuller(np.diff(walk))[1], 4))   # large, then ~0
```
!! Differencing too often adds noise. If the lag-1 autocorrelation drops below about −0.5, you went too far.
!! Two unrelated random walks often look strongly correlated (**spurious regression**). Compare their *changes*.
%% **ADF: small p is good. KPSS: large p is good.**
Q: How can you tell whether a time series is stationary?
A: Plot it with a rolling mean and rolling standard deviation: both should be flat. Look at the ACF: it should fall quickly. Then test: ADF should reject its null (p < 0.05), and KPSS should not. If they disagree, there may be a trend that can be removed by detrending.
Q: Do machine learning models such as XGBoost need stationary data?
A: Not formally, but trees can't extrapolate a trend: they never predict beyond values seen in training. So I model differences, growth rates or the ratio to a recent average, then convert back.
? An ADF test gives p = 0.62. You conclude
- the series is stationary, because p is above 0.05
+ there is no evidence of stationarity; consider differencing
- the series is white noise
- the test failed
= ADF's null is non-stationarity, and a large p-value fails to reject it.
? The best simple forecast for a random walk is
- the long-run mean
+ the last observed value
- zero
- a seasonal average
= The changes are unpredictable, so today's value is the best guess for tomorrow.

=== acf-pacf | Autocorrelation: ACF and PACF | 2
> ACF asks how much today resembles k days ago. PACF asks the same after removing what the days in between already explain.
@ Family likeness. You look like your grandfather (ACF). But is that only because you both look like your father? PACF asks what is left once the father is accounted for.
::sim acf

## Reading the plots

| Model | ACF | PACF |
|---|---|---|
| AR(p) | fades out slowly | **cuts off after lag p** |
| MA(q) | **cuts off after lag q** | fades out slowly |
| ARMA | fades | fades |

Spikes at 12, 24, 36: yearly season in monthly data. ACF that stays high for ages: not stationary, so difference.

The dashed band is about $\pm\frac{1.96}{\sqrt n}$. With 100 points: ±0.196. Bars inside it are probably noise. With 20 lags, expect about one outside by luck.

**Worked example.** For AR(1) with $\phi=0.7$, the ACF is $0.7,0.49,0.34,\dots$ ($\phi^k$), and the PACF is $0.7$ then nothing.

## Checking residuals

After fitting, residuals should show no autocorrelation. The **Ljung–Box** test checks many lags at once: a *large* p-value is what you want.
!! Real plots are messy. Use them for a starting point, then compare models with AIC and a time-based test.
%% **P**ACF finds **p** (the AR part). The other one finds q.
Q: How do you choose p, d and q for an ARIMA model?
A: $d$: the number of differences needed for stationarity, usually 0 or 1. Then ACF and PACF on the differenced series: PACF cut-off suggests $p$, ACF cut-off suggests $q$. I compare a few neighbours by AICc, or let `auto_arima` search, check the residuals with Ljung–Box, and finally judge forecasts on held-out periods.
Q: What is the difference between ACF and PACF?
A: ACF at lag 3 includes indirect effects: today is linked to yesterday, yesterday to the day before, and so on. PACF at lag 3 removes the effect of lags 1 and 2 and shows only the direct link.
? PACF cuts off after lag 2 and ACF fades gradually. A good first model is
+ AR(2)
- MA(2)
- ARIMA(0,2,0)
- white noise
= A sharp PACF cut-off gives the order of the AR part.
? The ACF of model residuals has a large spike at lag 7 for daily data. You should
- celebrate
+ add a weekly seasonal term
- remove the last week
- lower the learning rate
= There is a weekly pattern left that the model missed.

=== smoothing | Moving averages and exponential smoothing | 1
> Forecast with a weighted average of the past, where recent days count more.
@ What will the weather be like tomorrow? You remember today well, yesterday fairly well, and last month hardly at all. Your guess weighs them in that way.
- **Moving average**: mean of the last $k$ values. Good for *seeing* the trend.
- **Simple exponential smoothing**: $\ell_t=\alpha y_t+(1-\alpha)\ell_{t-1}$. No trend, no season.
- **Holt**: adds a trend.
- **Holt–Winters**: adds trend and season.

::sim smoothing

$\alpha$ near 1: reacts quickly, jumpy. $\alpha$ near 0: smooth, slow to react. The weights are $\alpha,\alpha(1-\alpha),\alpha(1-\alpha)^2,\dots$

**Worked example.** $\alpha=0.3$, last level 100, today 110: new level $=0.3\times110+0.7\times100=103$. The forecast for tomorrow is 103.

## Baselines you must beat

| Baseline | Forecast |
|---|---|
| Naive | last value |
| Seasonal naive | same day last week, or same month last year |
| Mean | average of all history |
| Drift | last value plus average change |

If your neural network loses to seasonal naive, ship seasonal naive.

A **damped trend** flattens out over time. It often beats a straight-line trend for long horizons, since few things grow for ever.
!! A centred moving average uses future values. Fine for a chart, cheating as a forecasting feature.
!! The "MA" in ARIMA isn't a moving average of values. It is a weighted sum of past *errors*.
%% **Simple = level. Holt = + trend. Winters = + season** (winter is a season).
::play forecasting
Q: When would you use exponential smoothing rather than ARIMA?
A: When I need many fast, robust forecasts with clear level, trend and season, such as thousands of shop items. It needs little tuning and is easy to explain. ARIMA suits series with richer autocorrelation, and can include outside variables. They overlap: simple smoothing equals ARIMA(0,1,1). I'd compare them by backtesting.
Q: Why do you always start with a naive forecast?
A: It shows how hard the problem is and what value a model adds. An error of 8% means nothing until I know that seasonal naive gives 7%. It is also a safe fallback in production.
? α = 0.2, previous level 50, new observation 60. The new level is
- 58
+ 52
- 55
- 60
= 0.2 × 60 + 0.8 × 50 = 52.
? Which method models level, trend and season?
- Simple exponential smoothing
- Holt
+ Holt–Winters
- Naive
= Winters extended Holt's method with a seasonal part.

=== arima | ARIMA and SARIMA | 2
> ARIMA predicts the next value from its own past values (AR), after differencing (I), plus its recent mistakes (MA).
@ Throwing darts. You aim near your last few throws (AR), adjust for a steady drift (I), and correct for how far off you just were (MA).
$$y'_t=c+\underbrace{\phi_1y'_{t-1}+\dots}_{AR(p)}+\underbrace{\theta_1\epsilon_{t-1}+\dots}_{MA(q)}+\epsilon_t$$

$y'$ is the series after $d$ differences. **ARIMA(p, d, q)**.

**SARIMA(p,d,q)(P,D,Q)[m]** adds the same three parts at the seasonal distance $m$: 12 for monthly, 7 for daily with weekly rhythm. **SARIMAX** adds outside variables, such as price or holidays.

## Special cases

| Model | Is |
|---|---|
| ARIMA(0,0,0) | white noise |
| ARIMA(0,1,0) | random walk |
| ARIMA(1,0,0) | AR(1) |
| ARIMA(0,1,1) | simple exponential smoothing |

## The Box–Jenkins recipe

::flow Plot, transform > Difference until stationary > Read ACF and PACF > Fit a few models > Compare AICc > Check residuals > Forecast

```python
import numpy as np, warnings; warnings.filterwarnings("ignore")
from statsmodels.tsa.arima.model import ARIMA
rng = np.random.default_rng(0); e = rng.normal(size=400); y = np.zeros(400)
for t in range(1, 400): y[t] = .7 * y[t-1] + e[t]
fit = ARIMA(y[:380], order=(1, 0, 0)).fit()
print(fit.params[1].round(2), fit.get_forecast(20).conf_int().shape)   # about 0.7, (20, 2)
```

**AIC** $=2k-2\ln L$: rewards fit, charges for parameters. Lower is better. Compare only models with the same differencing.

**GARCH** models changing *variance*: calm and stormy periods in finance. **VAR** models several series that influence each other.
!! To use SARIMAX with temperature, you need *future* temperature. The error of that forecast adds to yours.
!! Intervals widen with the horizon. Showing one line without them is misleading.
%% **AR = own past. I = differences. MA = past mistakes.**
Q: Explain ARIMA(1,1,1).
A: Take first differences to remove the trend. Then model today's change as a constant, plus a share of yesterday's change (AR 1), plus a share of yesterday's forecast error (MA 1), plus new noise. To forecast levels, add the predicted changes back up.
Q: What are ARIMA's weaknesses?
A: It assumes linear links and stationarity after differencing. It needs one model per series, so it scales poorly to thousands of items. It handles one season length and struggles with long ones, such as 365. It can't share information between similar series. For those cases I use boosting with lag features, or global neural models.
? Monthly data with a yearly pattern: what is m in SARIMA(p,d,q)(P,D,Q)[m]?
- 4
- 7
+ 12
- 365
= There are 12 observations in one seasonal cycle.
? ARIMA(0,1,0) is the same as
- white noise
+ a random walk
- a seasonal model
- AR(1)
= Its first difference is pure noise.

=== forecast-validation | Backtesting and forecast metrics | 1
> Always train on the past and test on the future, several times over, and compare with a naive forecast.
@ To test a fortune-teller, you don't ask about last week.
::fig backtest || Rolling origin: the training window moves on, and each test block lies strictly after it.

**Expanding window**: keep all history. **Sliding window**: keep only the recent past, when old data misleads.

Match the test to real use: if the business needs forecasts 4 weeks ahead, test 4 weeks ahead, and leave a gap if data arrives late.

## Metrics

| Metric | Note |
|---|---|
| MAE, RMSE | in units; can't compare between series |
| MAPE | a percentage; explodes near zero; favours low forecasts |
| WAPE | $\sum\lvert e\rvert/\sum\lvert y\rvert$: weights big items; popular in retail |
| **MASE** | MAE ÷ MAE of a naive forecast on training data. Below 1 = better than naive |
| Pinball loss | for quantile forecasts |
| Coverage | do 90% intervals contain 90% of outcomes? |

**Worked example.** Actual 100, 200; forecast 110, 180. Errors 10 and 20. WAPE $=30/300=10\%$. MAPE $=(10\%+10\%)/2=10\%$.

## Forecasts for decisions

If running out costs three times as much as one item too many, order the $\frac{3}{3+1}=75$th percentile, not the mean (the **newsvendor** rule). So predict quantiles.
!! Look-ahead bias hides in features: a rolling mean that includes today, or scaling on the full series.
!! One test period may be a lucky one. Use at least three to five folds that cover the main season.
%% **Past → future. Many folds. Beat naive.**
Q: How do you validate a forecasting model?
A: Rolling-origin backtesting: fix the horizon the business needs, move the cut-off through time, refit, forecast and average the errors over the folds. I compare with seasonal naive using MASE or WAPE, look at errors by horizon and by segment, and check that prediction intervals have the right coverage. I never shuffle.
Q: MAPE looks great, but the warehouse keeps running out of stock. Why?
A: MAPE punishes over-forecasting more: the error of a low forecast can't exceed 100%, while a high one has no limit. So a model tuned on it guesses low. It also hides the biggest items. I'd use WAPE and bias, predict a high quantile set by the cost of running out, and measure service level.
? A model has MASE = 1.3. It is
- 30% better than naive
+ worse than a naive forecast
- perfect
- overfitted for certain
= A value above 1 means larger errors than the naive benchmark.
? Which feature leaks when forecasting day t?
- Sales on day t − 7
+ The average of days t − 3 to t + 3
- The weekday of day t
- Whether day t is a public holiday
= A centred window uses days that haven't happened yet. Calendar facts are known in advance.

=== ml-forecasting | Machine learning for forecasting | 2
> Turn the series into a table of lags and calendar facts, and any regression model can forecast. One global model can learn from thousands of series at once.
@ One shopkeeper knows one shop. A regional manager has seen 500 shops, so a new one doesn't surprise her. That is a global model.
## From series to table

| Feature | Example |
|---|---|
| Lags | sales 1, 7, 28 days ago |
| Rolling | mean of the 7 days *before* today |
| Calendar | weekday, month, holiday, days to payday |
| Known ahead | price, promotion |
| Static | shop size, product group |

Then train LightGBM or XGBoost. This approach won or came near the top in major retail forecasting competitions.

## Several steps ahead

- **Recursive**: predict tomorrow, feed it back, repeat. One model; errors add up.
- **Direct**: a model for each horizon. No build-up, more models.
- **Multi-output**: one model predicts all steps (neural networks).

## Which model?

| Model | Good when |
|---|---|
| Seasonal naive, ETS, ARIMA | few series, short history |
| **Prophet** | strong seasons and holidays; quick, readable; often beaten on accuracy |
| Boosting with lags | many series, many outside factors |
| DeepAR, N-BEATS, TFT | very many related series |
| Foundation models (TimesFM, Chronos) | little history; forecasts without training |

**Hierarchies**: forecasts for shops should add up to the region. **Reconciliation** adjusts them so that they do.

**Slow sellers** with many zeros: Croston's method, or a Poisson/Tweedie loss.
!! Trees can't predict above the training maximum. For growing series, model the change or the ratio to a recent mean.
!! With recursive forecasts, lags beyond the first step are predictions, not facts. Test in the same way.
%% **Lags + calendar + known future = a table.**
::play forecasting
Q: How would you forecast daily sales for 10,000 products?
A: One global LightGBM model. Target: sales, or sales divided by a recent average. Features: lags of 7, 14 and 28 days, rolling means, weekday, holidays, price, promotion, product and shop attributes. Validate with rolling origins at the horizon needed, scored with WAPE against seasonal naive. Predict quantiles for stock decisions, treat new and slow products separately, retrain weekly and monitor bias by category.
Q: When would you use an LSTM or transformer for forecasting?
A: With thousands of related, long series, complex interactions and enough engineering time. For a handful of short series they usually lose to classic methods. I'd always compare with seasonal naive and boosting, since the gain is often small for the added cost.
? The main drawback of recursive multi-step forecasting is that
- it needs a separate model for every step ahead
+ errors build up, because predictions are fed back as inputs
- it can't use lags
- it needs stationary data
= A mistake on day 1 affects day 2, and so on.
? Which feature is safe when forecasting 7 days ahead?
- Yesterday's sales
- The average of the last 3 days
+ Sales 7 days before the target date
- Today's closing stock
= At forecast time, the most recent known value lies 7 days before the target. Anything later isn't available yet.
