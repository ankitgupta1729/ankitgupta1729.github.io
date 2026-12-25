---
slug: linear-regression
title: Linear regression: least squares, geometry and inference
subject: Probability and statistics
unit: Statistics (M.Stat PSB)
exams: isi-cmi, gate
level: Beginner to exam level
summary: Fit a least squares line by hand and in matrix form, see it as an orthogonal projection, read R² and the ANOVA split correctly, and test and interval-estimate the coefficients and predictions.
refs:
  - MIT OpenCourseWare 18.650: Statistics for Applications | https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
  - OpenStax: Introductory Statistics (free textbook), Chapter 12 | https://openstax.org/details/books/introductory-statistics
  - NIST/SEMATECH e-Handbook: Linear least squares regression | https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm
  - Wikipedia: Ordinary least squares | https://en.wikipedia.org/wiki/Ordinary_least_squares
---

## Hours and marks

Eight students recorded how many hours they studied for a test and the marks they got:

| hours $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| marks $y$ | 52 | 55 | 61 | 60 | 68 | 70 | 74 | 79 |

The points rise roughly in a straight line. Which line? Any line misses most points a little. **Least squares** picks the line that makes the misses, squared and added up, as small as possible. Squaring treats overshoots and undershoots alike, punishes big misses more than small ones, and, most usefully, gives a clean formula. That formula, its geometry and what it lets you conclude are the whole of this lesson.

## Fitting the line

We look for $\hat{y} = \hat\beta_0 + \hat\beta_1 x$ minimising

$$Q(\beta_0, \beta_1) = \sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2.$$

Setting both partial derivatives to zero gives the **normal equations**:

$$\sum (y_i - \beta_0 - \beta_1 x_i) = 0, \qquad \sum x_i (y_i - \beta_0 - \beta_1 x_i) = 0.$$

Write $S_{xx} = \sum (x_i - \bar{x})^2$, $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{yy} = \sum (y_i - \bar{y})^2$. Solving,

$$\hat\beta_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat\beta_0 = \bar{y} - \hat\beta_1 \bar{x}.$$

For hand work use the shortcuts $S_{xx} = \sum x_i^2 - n\bar{x}^2$ and $S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}$.

**Worked example 1.** Fit the line to the table.

$\bar{x} = 4.5$, $\bar{y} = 519/8 = 64.875$. $\sum x_i^2 = 204$, so $S_{xx} = 204 - 8(4.5)^2 = 42$. $\sum x_i y_i = 2495$, so $S_{xy} = 2495 - 8(4.5)(64.875) = 159.5$. Then $\hat\beta_1 = 159.5/42 = 3.798$ and $\hat\beta_0 = 64.875 - 3.798 \times 4.5 = 47.79$.

**$\hat{y} = 47.79 + 3.80x$**: each extra hour goes with about 3.8 more marks.

```figure The least squares line and the residuals (coral). The line is chosen to make the sum of the squared coral lengths as small as possible. It always passes through the point of means (green).
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scatter plot of marks against hours studied for eight students, with the least squares line and the vertical residuals drawn from each point to the line">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="70" y1="223.9" x2="530" y2="223.9" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="228.9" font-size="13" fill="#64748b" text-anchor="end">50</text>
<line x1="70" y1="163.3" x2="530" y2="163.3" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="168.3" font-size="13" fill="#64748b" text-anchor="end">60</text>
<line x1="70" y1="102.7" x2="530" y2="102.7" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="107.7" font-size="13" fill="#64748b" text-anchor="end">70</text>
<line x1="70" y1="42.1" x2="530" y2="42.1" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="47.1" font-size="13" fill="#64748b" text-anchor="end">80</text>
<line x1="70" y1="230" x2="70" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="70" y="250" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="121.1" y1="230" x2="121.1" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="121.1" y="250" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="172.2" y1="230" x2="172.2" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="172.2" y="250" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="223.3" y1="230" x2="223.3" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="223.3" y="250" font-size="13" fill="#64748b" text-anchor="middle">3</text>
<line x1="274.4" y1="230" x2="274.4" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="274.4" y="250" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="325.6" y1="230" x2="325.6" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="325.6" y="250" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="376.7" y1="230" x2="376.7" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="376.7" y="250" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="427.8" y1="230" x2="427.8" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="427.8" y="250" font-size="13" fill="#64748b" text-anchor="middle">7</text>
<line x1="478.9" y1="230" x2="478.9" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="478.9" y="250" font-size="13" fill="#64748b" text-anchor="middle">8</text>
<line x1="530" y1="230" x2="530" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="530" y="250" font-size="13" fill="#64748b" text-anchor="middle">9</text>
<line x1="70" y1="230" x2="530" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70" y1="30" x2="70" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<text x="300" y="270" font-size="14" fill="#1b2160" text-anchor="middle">hours studied (x)</text>
<text x="26" y="130" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 26 130)">marks (y)</text>
<polyline points="85.3,230.5 87.5,229.5 89.6,228.5 91.8,227.6 93.9,226.6 96.1,225.6 98.2,224.7 100.4,223.7 102.5,222.7 104.7,221.8 106.8,220.8 108.9,219.8 111.1,218.9 113.2,217.9 115.4,216.9 117.5,216 119.7,215 121.8,214 124,213.1 126.1,212.1 128.3,211.1 130.4,210.2 132.6,209.2 134.7,208.2 136.9,207.3 139,206.3 141.1,205.3 143.3,204.4 145.4,203.4 147.6,202.4 149.7,201.5 151.9,200.5 154,199.5 156.2,198.6 158.3,197.6 160.5,196.6 162.6,195.7 164.8,194.7 166.9,193.7 169.1,192.8 171.2,191.8 173.3,190.8 175.5,189.9 177.6,188.9 179.8,187.9 181.9,187 184.1,186 186.2,185 188.4,184.1 190.5,183.1 192.7,182.1 194.8,181.2 197,180.2 199.1,179.2 201.3,178.3 203.4,177.3 205.5,176.3 207.7,175.4 209.8,174.4 212,173.4 214.1,172.5 216.3,171.5 218.4,170.5 220.6,169.6 222.7,168.6 224.9,167.6 227,166.7 229.2,165.7 231.3,164.7 233.5,163.8 235.6,162.8 237.7,161.8 239.9,160.9 242,159.9 244.2,158.9 246.3,158 248.5,157 250.6,156 252.8,155.1 254.9,154.1 257.1,153.1 259.2,152.2 261.4,151.2 263.5,150.2 265.7,149.3 267.8,148.3 269.9,147.3 272.1,146.4 274.2,145.4 276.4,144.4 278.5,143.5 280.7,142.5 282.8,141.5 285,140.6 287.1,139.6 289.3,138.6 291.4,137.7 293.6,136.7 295.7,135.7 297.9,134.8 300,133.8 302.1,132.8 304.3,131.9 306.4,130.9 308.6,129.9 310.7,129 312.9,128 315,127 317.2,126.1 319.3,125.1 321.5,124.1 323.6,123.2 325.8,122.2 327.9,121.2 330.1,120.3 332.2,119.3 334.3,118.3 336.5,117.4 338.6,116.4 340.8,115.4 342.9,114.5 345.1,113.5 347.2,112.5 349.4,111.6 351.5,110.6 353.7,109.6 355.8,108.7 358,107.7 360.1,106.7 362.3,105.8 364.4,104.8 366.5,103.8 368.7,102.9 370.8,101.9 373,100.9 375.1,100 377.3,99 379.4,98 381.6,97.1 383.7,96.1 385.9,95.1 388,94.2 390.2,93.2 392.3,92.2 394.5,91.3 396.6,90.3 398.7,89.3 400.9,88.4 403,87.4 405.2,86.4 407.3,85.5 409.5,84.5 411.6,83.5 413.8,82.6 415.9,81.6 418.1,80.6 420.2,79.7 422.4,78.7 424.5,77.7 426.7,76.8 428.8,75.8 430.9,74.8 433.1,73.9 435.2,72.9 437.4,71.9 439.5,71 441.7,70 443.8,69 446,68.1 448.1,67.1 450.3,66.1 452.4,65.2 454.6,64.2 456.7,63.2 458.9,62.3 461,61.3 463.1,60.3 465.3,59.4 467.4,58.4 469.6,57.4 471.7,56.5 473.9,55.5 476,54.5 478.2,53.6 480.3,52.6 482.5,51.6 484.6,50.7 486.8,49.7 488.9,48.7 491.1,47.8 493.2,46.8 495.3,45.8 497.5,44.9 499.6,43.9 501.8,42.9 503.9,42 506.1,41 508.2,40 510.4,39.1 512.5,38.1 514.7,37.1" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="121.1" y1="211.8" x2="121.1" y2="214.3" stroke="#e8553a" stroke-width="3"/>
<line x1="172.2" y1="193.6" x2="172.2" y2="191.3" stroke="#e8553a" stroke-width="3"/>
<line x1="223.3" y1="157.3" x2="223.3" y2="168.3" stroke="#e8553a" stroke-width="3"/>
<line x1="274.4" y1="163.3" x2="274.4" y2="145.3" stroke="#e8553a" stroke-width="3"/>
<line x1="325.6" y1="114.8" x2="325.6" y2="122.3" stroke="#e8553a" stroke-width="3"/>
<line x1="376.7" y1="102.7" x2="376.7" y2="99.3" stroke="#e8553a" stroke-width="3"/>
<line x1="427.8" y1="78.5" x2="427.8" y2="76.2" stroke="#e8553a" stroke-width="3"/>
<line x1="478.9" y1="48.2" x2="478.9" y2="53.2" stroke="#e8553a" stroke-width="3"/>
<circle cx="121.1" cy="211.8" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="172.2" cy="193.6" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="223.3" cy="157.3" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="274.4" cy="163.3" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="325.6" cy="114.8" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="376.7" cy="102.7" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="427.8" cy="78.5" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="478.9" cy="48.2" r="5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="300" cy="133.8" r="6" fill="#fff" stroke="#15803d" stroke-width="2.5"/>
<text x="312" y="153.8" font-size="13" fill="#15803d" text-anchor="start">(x̄, ȳ) = (4.5, 64.9)</text>
<text x="95.6" y="36.1" font-size="15" fill="#2a3bd1" text-anchor="start" font-weight="bold">ŷ = 47.79 + 3.80x</text>
<text x="95.6" y="54.2" font-size="13" fill="#e8553a" text-anchor="start">coral: residuals eᵢ = yᵢ − ŷᵢ</text>
</g>
</svg>
```

The **residuals** $e_i = y_i - \hat{y}_i$ obey two facts that come straight from the normal equations, and exams test both:

- $\sum e_i = 0$, so the line passes through $(\bar{x}, \bar{y})$;
- $\sum x_i e_i = 0$: the residuals are uncorrelated with $x$.

### Slope and correlation

With $r = S_{xy}/\sqrt{S_{xx}S_{yy}}$ the correlation coefficient and $s_x, s_y$ the standard deviations,

$$\hat\beta_1 = r\,\frac{s_y}{s_x}.$$

So the slope has the sign of $r$, and in standard units the line is $\hat{z}_y = r\,z_x$: a student 1 standard deviation above average in hours is predicted to be only $r$ standard deviations above average in marks. That pull towards the mean is **regression to the mean**, which gave the method its name.

Regressing $x$ on $y$ gives a **different** line, with slope $b_{xy} = S_{xy}/S_{yy}$. The two slopes multiply to $b_{yx}b_{xy} = r^2$, both lines pass through $(\bar{x}, \bar{y})$, and they coincide only when $|r| = 1$.

**Worked example 2 (ISI and JEE style).** The two regression lines are $3x + 2y = 26$ and $6x + y = 31$. Find the means and $r$.

Both lines pass through the means: solving, $\bar{x} = 4$, $\bar{y} = 7$. Try $3x + 2y = 26$ as $y$ on $x$: $b_{yx} = -3/2$; then $6x + y = 31$ is $x$ on $y$: $x = \tfrac{31}{6} - \tfrac{y}{6}$, $b_{xy} = -\tfrac16$. Product $\tfrac14 \le 1$, allowed. (The other assignment gives slopes $-6$ and $-\tfrac23$, product 4, impossible since $r^2 \le 1$.) Both slopes are negative, so **$r = -\tfrac12$**.

## The matrix form and the geometry

With $p$ coefficients (an intercept and $p - 1$ predictors), stack the data as $\mathbf{y} = X\boldsymbol\beta + \boldsymbol\varepsilon$, where $X$ is $n \times p$ with a first column of ones. Minimising $\|\mathbf{y} - X\boldsymbol\beta\|^2$ gives the normal equations

$$X^\top X\,\hat{\boldsymbol\beta} = X^\top \mathbf{y}, \qquad \hat{\boldsymbol\beta} = (X^\top X)^{-1}X^\top\mathbf{y},$$

provided the columns of $X$ are linearly independent. For our data, $X^\top X = \begin{pmatrix} 8 & 36 \\ 36 & 204 \end{pmatrix}$ and $X^\top\mathbf{y} = \begin{pmatrix} 519 \\ 2495 \end{pmatrix}$, which solve to the same $(47.79, 3.798)$.

**The geometry.** Think of $\mathbf{y}$ as one point in $n$-dimensional space. As $\boldsymbol\beta$ varies, $X\boldsymbol\beta$ sweeps out the **column space** of $X$, a $p$-dimensional flat. Least squares picks the point of that flat closest to $\mathbf{y}$, and the closest point is the **orthogonal projection**.

```figure Least squares is a projection. The fitted vector ŷ is the foot of the perpendicular from y to the plane spanned by the columns of X (here the column of ones and the column x), and the residual e is perpendicular to that plane.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The data vector y in n-dimensional space is projected onto the plane spanned by the column of ones and the column x. The fitted vector y-hat lies in the plane and the residual vector e is perpendicular to it">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polygon points="60,230 330,230 500,150 230,150" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="150" y1="205" x2="241" y2="214.1" stroke="#64748b" stroke-width="2"/>
<polygon points="250,215 240.6,218.6 241.5,209.6" fill="#64748b" stroke="none" stroke-width="1"/>
<text x="258" y="232" font-size="15" fill="#64748b" text-anchor="start" font-weight="bold">1</text>
<line x1="150" y1="205" x2="207.3" y2="169.7" stroke="#64748b" stroke-width="2"/>
<polygon points="215,165 209.7,173.5 205,165.9" fill="#64748b" stroke="none" stroke-width="1"/>
<text x="206" y="160" font-size="15" fill="#64748b" text-anchor="end" font-weight="bold">x</text>
<line x1="150" y1="205" x2="372.6" y2="50.1" stroke="#1b2160" stroke-width="3"/>
<polygon points="380,45 375.2,53.8 370,46.4" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="372" y="42" font-size="17" fill="#1b2160" text-anchor="end" font-weight="bold">y</text>
<line x1="150" y1="205" x2="371.1" y2="181" stroke="#15803d" stroke-width="3"/>
<polygon points="380,180 371.5,185.4 370.6,176.5" fill="#15803d" stroke="none" stroke-width="1"/>
<text x="300" y="206" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">ŷ = Xβ̂ = Hy</text>
<line x1="380" y1="180" x2="380" y2="45" stroke="#e8553a" stroke-width="3" stroke-dasharray="7 4"/>
<text x="392" y="118" font-size="15" fill="#e8553a" text-anchor="start" font-weight="bold">e = y − ŷ</text>
<polyline points="380,166 368,168 368,182" fill="none" stroke="#1b2160" stroke-width="1.5"/>
<text x="440" y="215" font-size="14" fill="#2a3bd1" text-anchor="middle">column space of X</text>
<text x="470" y="70" font-size="13" fill="#1b2160" text-anchor="middle">e ⟂ every column:</text>
<text x="470" y="90" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">Xᵀe = 0</text>
</g>
</svg>
```

Perpendicular means $X^\top(\mathbf{y} - X\hat{\boldsymbol\beta}) = 0$, which is exactly the normal equations: the geometry and the calculus agree. The projection is done by the **hat matrix**

$$H = X(X^\top X)^{-1}X^\top, \qquad \hat{\mathbf{y}} = H\mathbf{y}, \qquad \mathbf{e} = (I - H)\mathbf{y}.$$

$H$ is symmetric and idempotent ($H^2 = H$: projecting twice changes nothing), with trace $p$. The details of projections are in [Inner products and projections](/lessons/inner-products-and-projections).

Because $\hat{\mathbf{y}} \perp \mathbf{e}$ and the column of ones lies in the column space, Pythagoras gives the **ANOVA decomposition**:

$$\underbrace{\sum (y_i - \bar{y})^2}_{\text{SST}} = \underbrace{\sum (\hat{y}_i - \bar{y})^2}_{\text{SSR}} + \underbrace{\sum (y_i - \hat{y}_i)^2}_{\text{SSE}}.$$

## R² and what it does not tell you

$$R^2 = \frac{\text{SSR}}{\text{SST}} = 1 - \frac{\text{SSE}}{\text{SST}}$$

is the fraction of the variation in $y$ that the fitted model accounts for. It lies in $[0, 1]$ when there is an intercept. In simple regression $R^2 = r^2$.

For our data, SST $= 620.875$ and SSE $= 15.155$, so **$R^2 = 1 - 15.155/620.875 = 0.976$**: hours account for about 97.6% of the spread in marks.

Cautions:

- Adding any predictor never lowers $R^2$, even a useless one. **Adjusted $R^2$**, $1 - \dfrac{\text{SSE}/(n-p)}{\text{SST}/(n-1)}$, charges for each extra parameter.
- A high $R^2$ does not show the relationship is linear (a curve can give a high $R^2$ for a line), and a low one does not mean $x$ is useless.
- Correlation is not causation. Students who study more may differ in other ways too.
- One far-off point with an unusual $x$ (high **leverage**, a large diagonal entry $h_{ii}$ of $H$) can swing the whole line.

## The model behind inference

To say anything about the true line we need a model: $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$ with the errors having mean 0, the same variance $\sigma^2$, and no correlation with one another.

**Unbiasedness and variance.** $\hat{\boldsymbol\beta} = (X^\top X)^{-1}X^\top(X\boldsymbol\beta + \boldsymbol\varepsilon) = \boldsymbol\beta + (X^\top X)^{-1}X^\top\boldsymbol\varepsilon$, so $E[\hat{\boldsymbol\beta}] = \boldsymbol\beta$ and

$$\operatorname{Var}(\hat{\boldsymbol\beta}) = (X^\top X)^{-1}X^\top(\sigma^2 I)X(X^\top X)^{-1} = \sigma^2 (X^\top X)^{-1}.$$

In simple regression this gives $\operatorname{Var}(\hat\beta_1) = \sigma^2/S_{xx}$: spreading the $x$ values out pins the slope down better.

> **Gauss–Markov theorem.** Under these assumptions, least squares gives the best linear unbiased estimators (BLUE): no other unbiased estimator that is linear in y has smaller variance.

The error variance is estimated by

$$s^2 = \frac{\text{SSE}}{n - p},$$

dividing by the residual degrees of freedom ($n - 2$ for a line) to make it unbiased, for the same reason as the $n - 1$ in the sample variance.

## Inference on coefficients

If in addition the errors are **normal**, then

$$\frac{\hat\beta_1 - \beta_1}{s/\sqrt{S_{xx}}} \sim t_{n-2}.$$

This gives a **t-test** of $H_0: \beta_1 = 0$ ("$x$ has no linear effect") and a **confidence interval** $\hat\beta_1 \pm t_{\alpha/2, n-2}\,s/\sqrt{S_{xx}}$.

**Worked example 3.** Test whether hours matter, and give a 95% interval for the slope.

$s^2 = 15.155/6 = 2.526$, $s = 1.589$. Standard error $s/\sqrt{42} = 0.2452$. $t = 3.798/0.2452 = 15.49$ with 6 df; the 5% two-sided cut-off is 2.447. **Reject $H_0$ decisively.** Interval: $3.798 \pm 2.447 \times 0.2452 =$ **(3.20, 4.40) marks per hour**.

The **F-test** compares explained and unexplained variation:

$$F = \frac{\text{SSR}/(p - 1)}{\text{SSE}/(n - p)} \sim F_{p-1,\ n-p} \text{ under } H_0: \beta_1 = \dots = \beta_{p-1} = 0.$$

Here $F = (620.875 - 15.155)/2.526 = 239.8 = t^2$. In simple regression the F-test and the two-sided t-test for the slope are the same test.

### Predicting

At a new $x_0$, the fitted value $\hat{y}_0 = \hat\beta_0 + \hat\beta_1 x_0$ serves two purposes with different uncertainties:

- the **mean** response at $x_0$: $\hat{y}_0 \pm t\,s\sqrt{\dfrac1n + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}$;
- **one new observation** at $x_0$: $\hat{y}_0 \pm t\,s\sqrt{1 + \dfrac1n + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}$.

The extra 1 is the scatter of a single student around the mean, which no amount of data removes.

```figure The confidence band for the mean response (blue) and the wider prediction band for one new student (gold). Both widen as x moves away from x̄ = 4.5, and beyond the data (dashed line) the straight-line model itself is an assumption.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The fitted line with a narrow 95 percent confidence band for the mean response and a wider 95 percent prediction band for a single new observation, both widening away from the mean of x">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="70" y1="230" x2="530" y2="230" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="235" font-size="13" fill="#64748b" text-anchor="end">40</text>
<line x1="70" y1="163.3" x2="530" y2="163.3" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="168.3" font-size="13" fill="#64748b" text-anchor="end">60</text>
<line x1="70" y1="96.7" x2="530" y2="96.7" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="101.7" font-size="13" fill="#64748b" text-anchor="end">80</text>
<line x1="70" y1="30" x2="530" y2="30" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="35" font-size="13" fill="#64748b" text-anchor="end">100</text>
<line x1="70" y1="230" x2="70" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="70" y="250" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="111.8" y1="230" x2="111.8" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="111.8" y="250" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="153.6" y1="230" x2="153.6" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="153.6" y="250" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="195.5" y1="230" x2="195.5" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="195.5" y="250" font-size="13" fill="#64748b" text-anchor="middle">3</text>
<line x1="237.3" y1="230" x2="237.3" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="237.3" y="250" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="279.1" y1="230" x2="279.1" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="279.1" y="250" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="320.9" y1="230" x2="320.9" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="320.9" y="250" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="362.7" y1="230" x2="362.7" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="362.7" y="250" font-size="13" fill="#64748b" text-anchor="middle">7</text>
<line x1="404.5" y1="230" x2="404.5" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="404.5" y="250" font-size="13" fill="#64748b" text-anchor="middle">8</text>
<line x1="446.4" y1="230" x2="446.4" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="446.4" y="250" font-size="13" fill="#64748b" text-anchor="middle">9</text>
<line x1="488.2" y1="230" x2="488.2" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="488.2" y="250" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="530" y1="230" x2="530" y2="235" stroke="#64748b" stroke-width="1"/>
<text x="530" y="250" font-size="13" fill="#64748b" text-anchor="middle">11</text>
<line x1="70" y1="230" x2="530" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70" y1="30" x2="70" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<text x="300" y="270" font-size="14" fill="#1b2160" text-anchor="middle">hours studied (x)</text>
<text x="26" y="130" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 26 130)">marks</text>
<polygon points="70,187.6 74.6,186.3 79.3,185 83.9,183.8 88.6,182.5 93.2,181.2 97.9,179.9 102.5,178.6 107.2,177.3 111.8,176 116.5,174.7 121.1,173.3 125.8,172 130.4,170.7 135.1,169.4 139.7,168.1 144.3,166.8 149,165.4 153.6,164.1 158.3,162.8 162.9,161.4 167.6,160.1 172.2,158.8 176.9,157.4 181.5,156.1 186.2,154.7 190.8,153.4 195.5,152 200.1,150.6 204.7,149.3 209.4,147.9 214,146.5 218.7,145.2 223.3,143.8 228,142.4 232.6,141 237.3,139.6 241.9,138.2 246.6,136.8 251.2,135.4 255.9,134 260.5,132.6 265.2,131.2 269.8,129.8 274.4,128.4 279.1,127 283.7,125.5 288.4,124.1 293,122.7 297.7,121.2 302.3,119.8 307,118.4 311.6,116.9 316.3,115.5 320.9,114 325.6,112.6 330.2,111.1 334.8,109.6 339.5,108.2 344.1,106.7 348.8,105.2 353.4,103.8 358.1,102.3 362.7,100.8 367.4,99.3 372,97.8 376.7,96.3 381.3,94.9 386,93.4 390.6,91.9 395.3,90.4 399.9,88.9 404.5,87.3 409.2,85.8 413.8,84.3 418.5,82.8 423.1,81.3 427.8,79.8 432.4,78.3 437.1,76.7 441.7,75.2 446.4,73.7 451,72.2 455.7,70.6 460.3,69.1 464.9,67.6 469.6,66 474.2,64.5 478.9,62.9 483.5,61.4 488.2,59.9 492.8,58.3 497.5,56.8 502.1,55.2 506.8,53.7 511.4,52.1 516.1,50.6 520.7,49 525.4,47.4 530,45.9 530,83.7 525.4,85 520.7,86.2 516.1,87.5 511.4,88.8 506.8,90 502.1,91.3 497.5,92.5 492.8,93.8 488.2,95.1 483.5,96.3 478.9,97.6 474.2,98.9 469.6,100.2 464.9,101.4 460.3,102.7 455.7,104 451,105.3 446.4,106.6 441.7,107.8 437.1,109.1 432.4,110.4 427.8,111.7 423.1,113 418.5,114.3 413.8,115.6 409.2,116.9 404.5,118.2 399.9,119.5 395.3,120.8 390.6,122.1 386,123.5 381.3,124.8 376.7,126.1 372,127.4 367.4,128.7 362.7,130.1 358.1,131.4 353.4,132.7 348.8,134.1 344.1,135.4 339.5,136.8 334.8,138.1 330.2,139.5 325.6,140.8 320.9,142.2 316.3,143.5 311.6,144.9 307,146.3 302.3,147.6 297.7,149 293,150.4 288.4,151.8 283.7,153.2 279.1,154.5 274.4,155.9 269.8,157.3 265.2,158.7 260.5,160.1 255.9,161.5 251.2,162.9 246.6,164.4 241.9,165.8 237.3,167.2 232.6,168.6 228,170.1 223.3,171.5 218.7,172.9 214,174.4 209.4,175.8 204.7,177.2 200.1,178.7 195.5,180.1 190.8,181.6 186.2,183.1 181.5,184.5 176.9,186 172.2,187.5 167.6,188.9 162.9,190.4 158.3,191.9 153.6,193.4 149,194.8 144.3,196.3 139.7,197.8 135.1,199.3 130.4,200.8 125.8,202.3 121.1,203.8 116.5,205.3 111.8,206.8 107.2,208.3 102.5,209.8 97.9,211.4 93.2,212.9 88.6,214.4 83.9,215.9 79.3,217.4 74.6,219 70,220.5" fill="#b7791f" stroke="none" stroke-width="1" fill-opacity="0.22"/>
<polygon points="70,193.9 74.6,192.7 79.3,191.5 83.9,190.3 88.6,189.1 93.2,187.9 97.9,186.7 102.5,185.5 107.2,184.2 111.8,183 116.5,181.8 121.1,180.6 125.8,179.4 130.4,178.1 135.1,176.9 139.7,175.7 144.3,174.4 149,173.2 153.6,171.9 158.3,170.7 162.9,169.5 167.6,168.2 172.2,166.9 176.9,165.7 181.5,164.4 186.2,163.2 190.8,161.9 195.5,160.6 200.1,159.3 204.7,158 209.4,156.7 214,155.4 218.7,154.1 223.3,152.8 228,151.4 232.6,150.1 237.3,148.7 241.9,147.4 246.6,146 251.2,144.6 255.9,143.2 260.5,141.8 265.2,140.4 269.8,139 274.4,137.5 279.1,136.1 283.7,134.6 288.4,133.1 293,131.7 297.7,130.2 302.3,128.7 307,127.2 311.6,125.7 316.3,124.1 320.9,122.6 325.6,121.1 330.2,119.5 334.8,118 339.5,116.5 344.1,114.9 348.8,113.3 353.4,111.8 358.1,110.2 362.7,108.7 367.4,107.1 372,105.5 376.7,103.9 381.3,102.3 386,100.8 390.6,99.2 395.3,97.6 399.9,96 404.5,94.4 409.2,92.8 413.8,91.2 418.5,89.6 423.1,88 427.8,86.4 432.4,84.8 437.1,83.2 441.7,81.6 446.4,80 451,78.4 455.7,76.8 460.3,75.2 464.9,73.6 469.6,72 474.2,70.4 478.9,68.8 483.5,67.2 488.2,65.5 492.8,63.9 497.5,62.3 502.1,60.7 506.8,59.1 511.4,57.5 516.1,55.9 520.7,54.2 525.4,52.6 530,51 530,78.6 525.4,79.8 520.7,81 516.1,82.2 511.4,83.4 506.8,84.6 502.1,85.8 497.5,87 492.8,88.2 488.2,89.4 483.5,90.6 478.9,91.8 474.2,93 469.6,94.2 464.9,95.4 460.3,96.6 455.7,97.8 451,99 446.4,100.2 441.7,101.4 437.1,102.6 432.4,103.8 427.8,105.1 423.1,106.3 418.5,107.5 413.8,108.7 409.2,109.9 404.5,111.1 399.9,112.4 395.3,113.6 390.6,114.8 386,116 381.3,117.3 376.7,118.5 372,119.7 367.4,121 362.7,122.2 358.1,123.5 353.4,124.7 348.8,126 344.1,127.2 339.5,128.5 334.8,129.7 330.2,131 325.6,132.3 320.9,133.6 316.3,134.9 311.6,136.2 307,137.5 302.3,138.8 297.7,140.1 293,141.4 288.4,142.7 283.7,144.1 279.1,145.4 274.4,146.8 269.8,148.2 265.2,149.6 260.5,151 255.9,152.4 251.2,153.8 246.6,155.2 241.9,156.7 237.3,158.1 232.6,159.6 228,161 223.3,162.5 218.7,164 214,165.5 209.4,167 204.7,168.5 200.1,170 195.5,171.5 190.8,173.1 186.2,174.6 181.5,176.2 176.9,177.7 172.2,179.3 167.6,180.8 162.9,182.4 158.3,183.9 153.6,185.5 149,187.1 144.3,188.7 139.7,190.2 135.1,191.8 130.4,193.4 125.8,195 121.1,196.6 116.5,198.2 111.8,199.8 107.2,201.3 102.5,202.9 97.9,204.5 93.2,206.1 88.6,207.7 83.9,209.3 79.3,210.9 74.6,212.5 70,214.1" fill="#2a3bd1" stroke="none" stroke-width="1" fill-opacity="0.3"/>
<polyline points="70,204 72.3,203.4 74.6,202.7 76.9,202 79.2,201.3 81.5,200.6 83.8,199.9 86.1,199.2 88.4,198.5 90.7,197.8 93,197.1 95.3,196.4 97.6,195.7 99.9,195 102.2,194.3 104.5,193.6 106.8,192.9 109.1,192.2 111.4,191.5 113.7,190.8 116,190.1 118.3,189.4 120.6,188.7 122.9,188 125.2,187.3 127.5,186.6 129.8,185.9 132.1,185.2 134.4,184.6 136.7,183.9 139,183.2 141.3,182.5 143.6,181.8 145.9,181.1 148.2,180.4 150.5,179.7 152.8,179 155.1,178.3 157.4,177.6 159.7,176.9 162,176.2 164.3,175.5 166.6,174.8 168.9,174.1 171.2,173.4 173.5,172.7 175.8,172 178.1,171.3 180.4,170.6 182.7,169.9 185,169.2 187.3,168.5 189.6,167.8 191.9,167.1 194.2,166.5 196.5,165.8 198.8,165.1 201.1,164.4 203.4,163.7 205.7,163 208,162.3 210.3,161.6 212.6,160.9 214.9,160.2 217.2,159.5 219.5,158.8 221.8,158.1 224.1,157.4 226.4,156.7 228.7,156 231,155.3 233.3,154.6 235.6,153.9 237.9,153.2 240.2,152.5 242.5,151.8 244.8,151.1 247.1,150.4 249.4,149.7 251.7,149 254,148.3 256.3,147.7 258.6,147 260.9,146.3 263.2,145.6 265.5,144.9 267.8,144.2 270.1,143.5 272.4,142.8 274.7,142.1 277,141.4 279.3,140.7 281.6,140 283.9,139.3 286.2,138.6 288.5,137.9 290.8,137.2 293.1,136.5 295.4,135.8 297.7,135.1 300,134.4 302.3,133.7 304.6,133 306.9,132.3 309.2,131.6 311.5,130.9 313.8,130.2 316.1,129.6 318.4,128.9 320.7,128.2 323,127.5 325.3,126.8 327.6,126.1 329.9,125.4 332.2,124.7 334.5,124 336.8,123.3 339.1,122.6 341.4,121.9 343.7,121.2 346,120.5 348.3,119.8 350.6,119.1 352.9,118.4 355.2,117.7 357.5,117 359.8,116.3 362.1,115.6 364.4,114.9 366.7,114.2 369,113.5 371.3,112.8 373.6,112.1 375.9,111.4 378.2,110.8 380.5,110.1 382.8,109.4 385.1,108.7 387.4,108 389.7,107.3 392,106.6 394.3,105.9 396.6,105.2 398.9,104.5 401.2,103.8 403.5,103.1 405.8,102.4 408.1,101.7 410.4,101 412.7,100.3 415,99.6 417.3,98.9 419.6,98.2 421.9,97.5 424.2,96.8 426.5,96.1 428.8,95.4 431.1,94.7 433.4,94 435.7,93.3 438,92.7 440.3,92 442.6,91.3 444.9,90.6 447.2,89.9 449.5,89.2 451.8,88.5 454.1,87.8 456.4,87.1 458.7,86.4 461,85.7 463.3,85 465.6,84.3 467.9,83.6 470.2,82.9 472.5,82.2 474.8,81.5 477.1,80.8 479.4,80.1 481.7,79.4 484,78.7 486.3,78 488.6,77.3 490.9,76.6 493.2,75.9 495.5,75.2 497.8,74.5 500.1,73.9 502.4,73.2 504.7,72.5 507,71.8 509.3,71.1 511.6,70.4 513.9,69.7 516.2,69 518.5,68.3 520.8,67.6 523.1,66.9 525.4,66.2 527.7,65.5 530,64.8" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="111.8" cy="190" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="153.6" cy="180" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="195.5" cy="160" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="237.3" cy="163.3" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="279.1" cy="136.7" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="320.9" cy="130" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="362.7" cy="116.7" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<circle cx="404.5" cy="100" r="4" fill="#1b2160" stroke="#fff" stroke-width="1"/>
<line x1="425.5" y1="30" x2="425.5" y2="230" stroke="#64748b" stroke-width="1" stroke-dasharray="4 4"/>
<text x="477.7" y="203.3" font-size="13" fill="#64748b" text-anchor="middle">extrapolation</text>
<text x="86.7" y="46.7" font-size="13" fill="#2a3bd1" text-anchor="start" font-weight="bold">blue: mean response (CI)</text>
<text x="86.7" y="63.3" font-size="13" fill="#b7791f" text-anchor="start" font-weight="bold">gold: one new student (PI)</text>
</g>
</svg>
```

**Worked example 4.** Predict marks for 10 hours of study.

$\hat{y}_0 = 47.79 + 3.798 \times 10 = 85.76$. With $t = 2.447$: mean response **(82.19, 89.34)**; one student **(80.48, 91.04)**. But 10 hours lies outside the observed 1 to 8, so these intervals assume the line keeps going straight, which the data cannot confirm.

**Worked example 5 (summary statistics, exam style).** $n = 10$, $\sum x = 50$, $\sum y = 80$, $\sum x^2 = 300$, $\sum xy = 460$, $\sum y^2 = 760$. Find the line and $R^2$.

$S_{xx} = 300 - 250 = 50$, $S_{xy} = 460 - 400 = 60$, $S_{yy} = 760 - 640 = 120$. $\hat\beta_1 = 1.2$, $\hat\beta_0 = 8 - 1.2 \times 5 = 2$: **$\hat y = 2 + 1.2x$**. $r = 60/\sqrt{50 \times 120} = 0.775$, so **$R^2 = 0.6$**.

**Regression through the origin.** If the model is $y = \beta x + \varepsilon$ with no intercept, minimising $\sum (y_i - \beta x_i)^2$ gives $\hat\beta = \sum x_i y_i / \sum x_i^2$. The residuals then need not sum to zero, and the usual $R^2$ loses its meaning.

The calculations, done by machine:

```python
import numpy as np

x = np.array([1, 2, 3, 4, 5, 6, 7, 8.])
y = np.array([52, 55, 61, 60, 68, 70, 74, 79.])
X = np.column_stack([np.ones_like(x), x])
beta = np.linalg.solve(X.T @ X, X.T @ y)
e = y - X @ beta
sse, sst = e @ e, ((y - y.mean()) ** 2).sum()
s2 = sse / (len(y) - 2)
se_slope = np.sqrt(s2 * np.linalg.inv(X.T @ X)[1, 1])
print("beta:", beta.round(3))
print("sum of residuals:", round(e.sum(), 10), " sum of x*e:", round(x @ e, 10))
print("R^2:", round(1 - sse / sst, 4), " s:", round(np.sqrt(s2), 3))
print("t for slope:", round(beta[1] / se_slope, 2))
```

Output: `beta: [47.786  3.798]`, residual sums 0 (up to rounding), `R^2: 0.9756  s: 1.589`, `t for slope: 15.49`.

## Shortcuts and traps

- **The line passes through $(\bar x, \bar y)$.** Find the slope, then the intercept from the means.
- **$\hat\beta_1 = r\,s_y/s_x$** and in simple regression **$R^2 = r^2$**.
- **Two regression lines**: intersection = means; slopes multiply to $r^2$; the sign of $r$ is the sign of the slopes. Test both assignments and reject the one with product above 1.
- **Residuals sum to 0 and are orthogonal to every column of X**, but only when the model has an intercept (for the first fact).
- **Divide SSE by n − p**, not $n$, to estimate $\sigma^2$.
- **$F = t^2$** for the slope in simple regression.
- **Prediction intervals are always wider** than confidence intervals for the mean, and both are narrowest at $\bar x$.
- **$R^2$ never falls when you add a variable.** Use adjusted $R^2$ to compare models of different sizes.
- **Do not extrapolate** far beyond the observed $x$ values.

## Test yourself

<details><summary>1. If every y is doubled and 5 is added, what happens to the slope, intercept and R squared?</summary>

Slope doubles, intercept becomes $2\hat\beta_0 + 5$, and $R^2$ is unchanged (it is a ratio unaffected by linear rescaling of $y$).
</details>

<details><summary>2. The regression of y on x has slope 0.8 and that of x on y has slope 0.45. Find r.</summary>

$r^2 = 0.8 \times 0.45 = 0.36$, and both slopes are positive, so $r = 0.6$.
</details>

<details><summary>3. Show that the hat matrix H is idempotent.</summary>

$H^2 = X(X^\top X)^{-1}X^\top X(X^\top X)^{-1}X^\top = X(X^\top X)^{-1}X^\top = H$, since the middle $X^\top X(X^\top X)^{-1}$ is the identity.
</details>

<details><summary>4. A regression with an intercept and 3 predictors on 24 observations has SSE = 40 and SST = 200. Find R squared, adjusted R squared and the F statistic.</summary>

$R^2 = 1 - 40/200 = 0.8$. Here $p = 4$: adjusted $R^2 = 1 - \dfrac{40/20}{200/23} = 1 - 0.23 = 0.77$. $F = \dfrac{160/3}{40/20} = 26.7$ on 3 and 20 degrees of freedom.
</details>

<details><summary>5. Why is the variance of the slope estimate sigma squared over Sxx, and what does that suggest about designing an experiment?</summary>

$\hat\beta_1 = \sum (x_i - \bar x)y_i / S_{xx}$ is a linear combination of independent $y_i$ with variance $\sigma^2\sum(x_i - \bar x)^2/S_{xx}^2 = \sigma^2/S_{xx}$. To estimate the slope precisely, spread the $x$ values widely (while staying where the straight-line model is believable).
</details>

<details><summary>6. Fit y = beta x through the origin to the points (1, 2), (2, 3), (3, 7).</summary>

$\hat\beta = \dfrac{1 \cdot 2 + 2 \cdot 3 + 3 \cdot 7}{1 + 4 + 9} = \dfrac{29}{14} \approx 2.07$.
</details>
