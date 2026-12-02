---
title: 'Standard deviation, step by step'
description: 'How to compute the variance and standard deviation by hand, why we square the deviations, and when to divide by n − 1 instead of n.'
pubDate: '2026-11-30'
tags: ['statistics']
draft: true
---

The standard deviation tells us how spread out our data is around its mean. I want to go through it step by step, because each step has a reason, and once the reasons are clear the formula is easy to remember.

I first came across it in the EPAT program, but it never really clicked. I was using the formula without understanding it, because I had never studied statistics formally. It only clicked later, when I studied it properly at university.

## The steps

Say we have a sample of $n$ values: $x_1, x_2, \dots, x_n$.

**1. Calculate the mean.** The first thing we do is find the center of the data, the mean $\bar{x}$ ("x bar"):

$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

**2. Compute the deviation of each point.** Once we have the mean, we subtract it from each value. The result, $x_i - \bar{x}$, is the deviation of that point: how far it is from the mean, and in which direction.

**3. Square each deviation.** Next, we square each deviation to get $(x_i - \bar{x})^2$, the squared deviation.

This step is important. If we just added the deviations, the result would always be 0: the points above the mean cancel out the points below it. A total of 0 tells us nothing about how spread out the data is. Squaring makes every deviation positive, so they can't cancel each other.

<!-- added: why the sum is always 0 -->
In fact, it is always exactly 0, for any data:

$$
\sum_{i=1}^{n} (x_i - \bar{x}) = \sum_{i=1}^{n} x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0
$$

**4. Add the squared deviations and divide.** Now we add all the squared deviations and divide. The result is the **variance**. There are two versions, depending on what our data represents:

- If the data is the **whole population**, we divide by $n$. This is the population variance, $\sigma^2$ ("sigma squared"), where $\mu$ ("mu") is the population mean:

$$
\sigma^2 = \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2
$$

- If the data is a **sample** and we want to estimate the variance of the population it came from, we divide by $n - 1$. This is the sample variance, $s^2$:

$$
s^2 = \frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2
$$

<!-- added: why n - 1 -->
Why $n - 1$? We measure the deviations from $\bar{x}$, the mean of the sample itself, not from the true population mean. The sample mean is always "closer" to its own data than the true mean is, so the squared deviations come out a bit too small on average. Dividing by $n - 1$ instead of $n$ corrects for that. This is called **Bessel's correction**. In practice we almost always work with samples, so $n - 1$ is the one we usually use.

**5. Take the square root.** The variance has a problem: it is not in the same unit as the original data. Because we squared the deviations, if the data is in dollars the variance is in dollars squared, and the number is usually much bigger than the values themselves. That makes it hard to interpret.

To get back to the original unit, we take the square root of the variance. That is the **standard deviation**:

$$
s = \sqrt{s^2} = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}
$$

And that's essentially it.

<!-- added: worked example -->
## A worked example

Take five daily returns of a stock, in percent: $2, -1, 3, 0, 1$.

| Return $x_i$ | Deviation $x_i - \bar{x}$ | Squared deviation |
| --: | --: | --: |
| 2 | 1 | 1 |
| −1 | −2 | 4 |
| 3 | 2 | 4 |
| 0 | −1 | 1 |
| 1 | 0 | 0 |
| | **Sum: 0** | **Sum: 10** |

1. Mean: $\bar{x} = (2 - 1 + 3 + 0 + 1) / 5 = 1\%$
2. The deviations add up to 0, as expected.
3. The squared deviations add up to 10.
4. Sample variance: $s^2 = 10 / (5 - 1) = 2.5$, in $\%^2$, which doesn't mean much on its own. (The population variance would be $10 / 5 = 2$.)
5. Standard deviation: $s = \sqrt{2.5} \approx 1.58\%$, back in the original unit.

So on a typical day, this stock's return moves about 1.58 percentage points away from its average.

The same in Python:

```python
import statistics

returns = [2, -1, 3, 0, 1]

print(statistics.variance(returns))   # 2.5   (sample, n - 1)
print(statistics.pvariance(returns))  # 2     (population, n)
print(statistics.stdev(returns))      # 1.58...
```

<!-- added: quant connection -->
## Why it matters for quant work

In finance, the standard deviation of returns is called **volatility**, and it is the most common measure of risk. It shows up everywhere: comparing how risky two assets are, sizing positions, risk-adjusted performance measures like the Sharpe ratio, and option pricing.

One detail to watch: libraries don't all use the same default. Python's `statistics.stdev` and pandas' `.std()` divide by $n - 1$, but NumPy's `np.std()` divides by $n$ unless you pass `ddof=1`. On a long series the difference is tiny, but on a short one it isn't.

## References

- The Open University, *M140 Introducing statistics*.
