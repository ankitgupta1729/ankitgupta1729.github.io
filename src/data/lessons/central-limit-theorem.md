---
slug: central-limit-theorem
title: The central limit theorem, by experiment
subject: Probability and statistics
unit: Sampling distributions
exams: gate, isi-cmi, iiith
level: Exam level
summary: Why averages of almost anything end up shaped like a bell curve, what the standard error is, and how to use the normal approximation in exam problems, with a simulator that draws thousands of samples for you.
refs:
  - MIT OpenCourseWare RES.6-012: Introduction to Probability (John Tsitsiklis), unit 8 | https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/
  - OpenStax Introductory Statistics, chapter 7: The Central Limit Theorem | https://openstax.org/books/introductory-statistics-2e/pages/7-introduction
  - NIST/SEMATECH e-Handbook of Statistical Methods | https://www.itl.nist.gov/div898/handbook/
  - Wikipedia: Central limit theorem | https://en.wikipedia.org/wiki/Central_limit_theorem
---

## A surprising pattern

Roll one die: each number from 1 to 6 is equally likely, so a bar chart of the results is flat. Now roll **two** dice and take their average: averages near 3.5 become common and averages of 1 or 6 rare. The chart has a peak. Average **ten** dice and the chart becomes a smooth, symmetric hill: a **bell curve**.

This happens no matter where you start. Flat, lopsided, or just 0s and 1s: average enough independent values and the shape of the average is approximately **normal**. That is the central limit theorem (CLT), and it is the reason the normal distribution appears everywhere, from exam marks to measurement errors.

```figure The exact distribution of the average of n fair dice, worked out by counting. One die is flat; two give a triangle; by five or ten dice the bars hug the normal curve (coral) with mean 3.5 and standard deviation 1.708/√n.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four bar charts of the exact distribution of the average of 1, 2, 5 and 10 fair dice. The flat shape for one die becomes a peaked, bell-shaped histogram, with the matching normal curve drawn over it">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="17.3" y="162.7" width="18.2" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="38.8" y="162.7" width="18.2" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="60.2" y="162.7" width="18.2" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="81.6" y="162.7" width="18.2" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="103" y="162.7" width="18.2" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="124.5" y="162.7" width="18.2" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<line x1="20" y1="195" x2="140" y2="195" stroke="#1b2160" stroke-width="1.5"/>
<text x="26.4" y="213" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="80" y="213" font-size="13" fill="#64748b" text-anchor="middle">3.5</text>
<text x="133.6" y="213" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<text x="80" y="28" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">n = 1</text>
<rect x="158.9" y="184.2" width="9.1" height="10.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="169.6" y="173.5" width="9.1" height="21.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="180.3" y="162.7" width="9.1" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="191" y="151.9" width="9.1" height="43.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="201.7" y="141.2" width="9.1" height="53.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="212.4" y="130.4" width="9.1" height="64.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="223.2" y="141.2" width="9.1" height="53.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="233.9" y="151.9" width="9.1" height="43.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="244.6" y="162.7" width="9.1" height="32.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="255.3" y="173.5" width="9.1" height="21.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="266" y="184.2" width="9.1" height="10.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<polyline points="163.4,187.5 164,187.2 164.5,186.8 165,186.5 165.6,186.1 166.1,185.7 166.6,185.4 167.2,185 167.7,184.6 168.2,184.1 168.8,183.7 169.3,183.3 169.9,182.8 170.4,182.4 170.9,181.9 171.5,181.4 172,180.9 172.5,180.4 173.1,179.8 173.6,179.3 174.1,178.8 174.7,178.2 175.2,177.6 175.8,177 176.3,176.4 176.8,175.8 177.4,175.2 177.9,174.6 178.4,173.9 179,173.3 179.5,172.6 180,171.9 180.6,171.2 181.1,170.5 181.6,169.8 182.2,169.1 182.7,168.4 183.2,167.7 183.8,166.9 184.3,166.2 184.9,165.4 185.4,164.6 185.9,163.9 186.5,163.1 187,162.3 187.5,161.5 188.1,160.7 188.6,159.9 189.1,159.1 189.7,158.3 190.2,157.5 190.8,156.7 191.3,155.9 191.8,155.1 192.4,154.3 192.9,153.5 193.4,152.7 194,151.9 194.5,151.1 195,150.4 195.6,149.6 196.1,148.8 196.6,148 197.2,147.3 197.7,146.5 198.2,145.8 198.8,145 199.3,144.3 199.9,143.6 200.4,142.9 200.9,142.2 201.5,141.5 202,140.9 202.5,140.3 203.1,139.6 203.6,139 204.1,138.4 204.7,137.9 205.2,137.3 205.8,136.8 206.3,136.3 206.8,135.8 207.4,135.3 207.9,134.8 208.4,134.4 209,134 209.5,133.6 210,133.3 210.6,132.9 211.1,132.6 211.6,132.4 212.2,132.1 212.7,131.9 213.2,131.7 213.8,131.5 214.3,131.3 214.9,131.2 215.4,131.1 215.9,131 216.5,131 217,131 217.5,131 218.1,131 218.6,131.1 219.1,131.2 219.7,131.3 220.2,131.5 220.8,131.7 221.3,131.9 221.8,132.1 222.4,132.4 222.9,132.6 223.4,132.9 224,133.3 224.5,133.6 225,134 225.6,134.4 226.1,134.8 226.6,135.3 227.2,135.8 227.7,136.3 228.2,136.8 228.8,137.3 229.3,137.9 229.9,138.4 230.4,139 230.9,139.6 231.5,140.3 232,140.9 232.5,141.5 233.1,142.2 233.6,142.9 234.1,143.6 234.7,144.3 235.2,145 235.8,145.8 236.3,146.5 236.8,147.3 237.4,148 237.9,148.8 238.4,149.6 239,150.4 239.5,151.1 240,151.9 240.6,152.7 241.1,153.5 241.6,154.3 242.2,155.1 242.7,155.9 243.2,156.7 243.8,157.5 244.3,158.3 244.9,159.1 245.4,159.9 245.9,160.7 246.5,161.5 247,162.3 247.5,163.1 248.1,163.9 248.6,164.6 249.1,165.4 249.7,166.2 250.2,166.9 250.8,167.7 251.3,168.4 251.8,169.1 252.4,169.8 252.9,170.5 253.4,171.2 254,171.9 254.5,172.6 255,173.3 255.6,173.9 256.1,174.6 256.6,175.2 257.2,175.8 257.7,176.4 258.2,177 258.8,177.6 259.3,178.2 259.9,178.8 260.4,179.3 260.9,179.8 261.5,180.4 262,180.9 262.5,181.4 263.1,181.9 263.6,182.4 264.1,182.8 264.7,183.3 265.2,183.7 265.8,184.1 266.3,184.6 266.8,185 267.4,185.4 267.9,185.7 268.4,186.1 269,186.5 269.5,186.8 270,187.2 270.6,187.5" fill="none" stroke="#e8553a" stroke-width="2"/>
<line x1="157" y1="195" x2="277" y2="195" stroke="#1b2160" stroke-width="1.5"/>
<text x="163.4" y="213" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="217" y="213" font-size="13" fill="#64748b" text-anchor="middle">3.5</text>
<text x="270.6" y="213" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<text x="217" y="28" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">n = 2</text>
<rect x="298.6" y="194.9" width="3.6" height="0.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="302.9" y="194.4" width="3.6" height="0.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="307.2" y="193.1" width="3.6" height="1.9" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="311.5" y="190.6" width="3.6" height="4.4" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="315.8" y="186.3" width="3.6" height="8.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="320" y="179.3" width="3.6" height="15.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="324.3" y="169.5" width="3.6" height="25.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="328.6" y="157" width="3.6" height="38" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="332.9" y="142.7" width="3.6" height="52.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="337.2" y="127.7" width="3.6" height="67.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="341.5" y="113.9" width="3.6" height="81.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="345.8" y="103.4" width="3.6" height="91.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="350" y="97.8" width="3.6" height="97.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="354.3" y="97.8" width="3.6" height="97.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="358.6" y="103.4" width="3.6" height="91.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="362.9" y="113.9" width="3.6" height="81.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="367.2" y="127.7" width="3.6" height="67.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="371.5" y="142.7" width="3.6" height="52.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="375.8" y="157" width="3.6" height="38" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="380" y="169.5" width="3.6" height="25.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="384.3" y="179.3" width="3.6" height="15.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="388.6" y="186.3" width="3.6" height="8.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="392.9" y="190.6" width="3.6" height="4.4" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="397.2" y="193.1" width="3.6" height="1.9" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="401.5" y="194.4" width="3.6" height="0.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="405.8" y="194.9" width="3.6" height="0.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<polyline points="300.4,194.5 301,194.5 301.5,194.4 302,194.3 302.6,194.3 303.1,194.2 303.6,194.1 304.2,194 304.7,193.9 305.2,193.8 305.8,193.7 306.3,193.5 306.9,193.4 307.4,193.2 307.9,193.1 308.5,192.9 309,192.7 309.5,192.5 310.1,192.2 310.6,192 311.1,191.7 311.7,191.4 312.2,191.1 312.8,190.8 313.3,190.4 313.8,190 314.4,189.6 314.9,189.2 315.4,188.7 316,188.2 316.5,187.7 317,187.1 317.6,186.5 318.1,185.9 318.6,185.2 319.2,184.5 319.7,183.7 320.2,182.9 320.8,182.1 321.3,181.2 321.9,180.3 322.4,179.3 322.9,178.3 323.5,177.2 324,176.1 324.5,175 325.1,173.8 325.6,172.5 326.1,171.2 326.7,169.9 327.2,168.5 327.8,167 328.3,165.5 328.8,164 329.4,162.4 329.9,160.8 330.4,159.1 331,157.4 331.5,155.7 332,153.9 332.6,152.1 333.1,150.2 333.6,148.3 334.2,146.4 334.7,144.5 335.2,142.5 335.8,140.5 336.3,138.5 336.9,136.5 337.4,134.5 337.9,132.5 338.5,130.5 339,128.5 339.5,126.5 340.1,124.5 340.6,122.6 341.1,120.7 341.7,118.8 342.2,116.9 342.8,115.1 343.3,113.3 343.8,111.6 344.4,109.9 344.9,108.3 345.4,106.8 346,105.3 346.5,103.9 347,102.6 347.6,101.3 348.1,100.1 348.6,99.1 349.2,98.1 349.7,97.2 350.2,96.4 350.8,95.7 351.3,95.1 351.9,94.7 352.4,94.3 352.9,94 353.5,93.9 354,93.8 354.5,93.9 355.1,94 355.6,94.3 356.1,94.7 356.7,95.1 357.2,95.7 357.8,96.4 358.3,97.2 358.8,98.1 359.4,99.1 359.9,100.1 360.4,101.3 361,102.6 361.5,103.9 362,105.3 362.6,106.8 363.1,108.3 363.6,109.9 364.2,111.6 364.7,113.3 365.2,115.1 365.8,116.9 366.3,118.8 366.9,120.7 367.4,122.6 367.9,124.5 368.5,126.5 369,128.5 369.5,130.5 370.1,132.5 370.6,134.5 371.1,136.5 371.7,138.5 372.2,140.5 372.8,142.5 373.3,144.5 373.8,146.4 374.4,148.3 374.9,150.2 375.4,152.1 376,153.9 376.5,155.7 377,157.4 377.6,159.1 378.1,160.8 378.6,162.4 379.2,164 379.7,165.5 380.2,167 380.8,168.5 381.3,169.9 381.9,171.2 382.4,172.5 382.9,173.8 383.5,175 384,176.1 384.5,177.2 385.1,178.3 385.6,179.3 386.1,180.3 386.7,181.2 387.2,182.1 387.8,182.9 388.3,183.7 388.8,184.5 389.4,185.2 389.9,185.9 390.4,186.5 391,187.1 391.5,187.7 392,188.2 392.6,188.7 393.1,189.2 393.6,189.6 394.2,190 394.7,190.4 395.2,190.8 395.8,191.1 396.3,191.4 396.9,191.7 397.4,192 397.9,192.2 398.5,192.5 399,192.7 399.5,192.9 400.1,193.1 400.6,193.2 401.1,193.4 401.7,193.5 402.2,193.7 402.8,193.8 403.3,193.9 403.8,194 404.4,194.1 404.9,194.2 405.4,194.3 406,194.3 406.5,194.4 407,194.5 407.6,194.5" fill="none" stroke="#e8553a" stroke-width="2"/>
<line x1="294" y1="195" x2="414" y2="195" stroke="#1b2160" stroke-width="1.5"/>
<text x="300.4" y="213" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="354" y="213" font-size="13" fill="#64748b" text-anchor="middle">3.5</text>
<text x="407.6" y="213" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<text x="354" y="28" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">n = 5</text>
<rect x="436.5" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="438.7" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="440.8" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="442.9" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="445.1" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="447.2" y="194.9" width="1.8" height="0.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="449.4" y="194.8" width="1.8" height="0.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="451.5" y="194.6" width="1.8" height="0.4" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="453.7" y="194.2" width="1.8" height="0.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="455.8" y="193.5" width="1.8" height="1.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="457.9" y="192.3" width="1.8" height="2.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="460.1" y="190.3" width="1.8" height="4.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="462.2" y="187.2" width="1.8" height="7.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="464.4" y="182.7" width="1.8" height="12.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="466.5" y="176.5" width="1.8" height="18.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="468.7" y="168.4" width="1.8" height="26.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="470.8" y="158.1" width="1.8" height="36.9" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="472.9" y="145.8" width="1.8" height="49.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="475.1" y="131.8" width="1.8" height="63.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="477.2" y="116.6" width="1.8" height="78.4" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="479.4" y="101.1" width="1.8" height="93.9" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="481.5" y="86.3" width="1.8" height="108.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="483.7" y="73.2" width="1.8" height="121.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="485.8" y="62.9" width="1.8" height="132.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="487.9" y="56.4" width="1.8" height="138.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="490.1" y="54.2" width="1.8" height="140.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="492.2" y="56.4" width="1.8" height="138.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="494.4" y="62.9" width="1.8" height="132.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="496.5" y="73.2" width="1.8" height="121.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="498.7" y="86.3" width="1.8" height="108.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="500.8" y="101.1" width="1.8" height="93.9" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="502.9" y="116.6" width="1.8" height="78.4" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="505.1" y="131.8" width="1.8" height="63.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="507.2" y="145.8" width="1.8" height="49.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="509.4" y="158.1" width="1.8" height="36.9" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="511.5" y="168.4" width="1.8" height="26.6" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="513.7" y="176.5" width="1.8" height="18.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="515.8" y="182.7" width="1.8" height="12.3" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="517.9" y="187.2" width="1.8" height="7.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="520.1" y="190.3" width="1.8" height="4.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="522.2" y="192.3" width="1.8" height="2.7" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="524.4" y="193.5" width="1.8" height="1.5" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="526.5" y="194.2" width="1.8" height="0.8" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="528.7" y="194.6" width="1.8" height="0.4" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="530.8" y="194.8" width="1.8" height="0.2" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="532.9" y="194.9" width="1.8" height="0.1" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="535.1" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="537.2" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="539.4" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="541.5" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<rect x="543.7" y="195" width="1.8" height="0" rx="0" fill="#c9d0f5" stroke="none" stroke-width="0"/>
<polyline points="437.4,195 438,195 438.5,195 439,195 439.6,195 440.1,195 440.6,195 441.2,195 441.7,195 442.2,195 442.8,195 443.3,195 443.9,195 444.4,195 444.9,194.9 445.5,194.9 446,194.9 446.5,194.9 447.1,194.9 447.6,194.9 448.1,194.8 448.7,194.8 449.2,194.8 449.8,194.8 450.3,194.7 450.8,194.7 451.4,194.6 451.9,194.5 452.4,194.4 453,194.4 453.5,194.2 454,194.1 454.6,194 455.1,193.8 455.6,193.7 456.2,193.5 456.7,193.2 457.2,193 457.8,192.7 458.3,192.3 458.9,192 459.4,191.6 459.9,191.1 460.5,190.6 461,190 461.5,189.4 462.1,188.7 462.6,187.9 463.1,187.1 463.7,186.2 464.2,185.2 464.8,184.1 465.3,182.9 465.8,181.6 466.4,180.2 466.9,178.7 467.4,177 468,175.3 468.5,173.4 469,171.4 469.6,169.2 470.1,166.9 470.6,164.5 471.2,162 471.7,159.3 472.2,156.5 472.8,153.5 473.3,150.4 473.9,147.2 474.4,143.9 474.9,140.4 475.5,136.9 476,133.2 476.5,129.5 477.1,125.6 477.6,121.7 478.1,117.8 478.7,113.8 479.2,109.8 479.8,105.8 480.3,101.8 480.8,97.8 481.4,93.9 481.9,90 482.4,86.2 483,82.5 483.5,79 484,75.6 484.6,72.3 485.1,69.3 485.6,66.4 486.2,63.8 486.7,61.4 487.2,59.2 487.8,57.3 488.3,55.7 488.9,54.3 489.4,53.3 489.9,52.5 490.5,52 491,51.9 491.5,52 492.1,52.5 492.6,53.3 493.1,54.3 493.7,55.7 494.2,57.3 494.8,59.2 495.3,61.4 495.8,63.8 496.4,66.4 496.9,69.3 497.4,72.3 498,75.6 498.5,79 499,82.5 499.6,86.2 500.1,90 500.6,93.9 501.2,97.8 501.7,101.8 502.2,105.8 502.8,109.8 503.3,113.8 503.9,117.8 504.4,121.7 504.9,125.6 505.5,129.5 506,133.2 506.5,136.9 507.1,140.4 507.6,143.9 508.1,147.2 508.7,150.4 509.2,153.5 509.8,156.5 510.3,159.3 510.8,162 511.4,164.5 511.9,166.9 512.4,169.2 513,171.4 513.5,173.4 514,175.3 514.6,177 515.1,178.7 515.6,180.2 516.2,181.6 516.7,182.9 517.2,184.1 517.8,185.2 518.3,186.2 518.9,187.1 519.4,187.9 519.9,188.7 520.5,189.4 521,190 521.5,190.6 522.1,191.1 522.6,191.6 523.1,192 523.7,192.3 524.2,192.7 524.8,193 525.3,193.2 525.8,193.5 526.4,193.7 526.9,193.8 527.4,194 528,194.1 528.5,194.2 529,194.4 529.6,194.4 530.1,194.5 530.6,194.6 531.2,194.7 531.7,194.7 532.2,194.8 532.8,194.8 533.3,194.8 533.9,194.8 534.4,194.9 534.9,194.9 535.5,194.9 536,194.9 536.5,194.9 537.1,194.9 537.6,195 538.1,195 538.7,195 539.2,195 539.8,195 540.3,195 540.8,195 541.4,195 541.9,195 542.4,195 543,195 543.5,195 544,195 544.6,195" fill="none" stroke="#e8553a" stroke-width="2"/>
<line x1="431" y1="195" x2="551" y2="195" stroke="#1b2160" stroke-width="1.5"/>
<text x="437.4" y="213" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="491" y="213" font-size="13" fill="#64748b" text-anchor="middle">3.5</text>
<text x="544.6" y="213" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<text x="491" y="28" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">n = 10</text>
<text x="280" y="240" font-size="13" fill="#64748b" text-anchor="middle">coral: normal curve with mean 3.5 and SD 1.708/√n</text>
</g>
</svg>
```

See it happen. Start with $n = 1$ (the population itself), then drag $n$ up slowly:

```widget clt
{}
```

## The statement

Let $X_1, X_2, \dots, X_n$ be **independent** and **identically distributed**, each with mean $\mu$ and finite variance $\sigma^2$. Let $\bar{X}_n = \frac{1}{n}(X_1 + \dots + X_n)$ be their average. Then, as $n$ grows,

$$\frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} \;\longrightarrow\; N(0, 1) \text{ in distribution.}$$

In words: for large $n$, the sample mean is approximately normal, with mean $\mu$ and standard deviation $\sigma / \sqrt{n}$. Equivalently, the **sum** $S_n = X_1 + \dots + X_n$ is approximately $N(n\mu, \, n\sigma^2)$.

Three things to notice:

1. **The centre doesn't move:** $E[\bar{X}_n] = \mu$ exactly, for every $n$.
2. **The spread shrinks like $1/\sqrt{n}$:** to halve the uncertainty, you need four times the data. The quantity $\sigma/\sqrt{n}$ is called the **standard error**.
3. **The shape becomes normal,** whatever the original shape, as long as the variance is finite.

## Why $\sqrt{n}$?

For independent variables, variances add: $\operatorname{Var}(S_n) = n\sigma^2$. Dividing by $n$ to get the mean divides the variance by $n^2$:

$$\operatorname{Var}(\bar{X}_n) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}, \qquad \operatorname{SD}(\bar{X}_n) = \frac{\sigma}{\sqrt{n}}.$$

This part is exact and needs no CLT. The CLT adds the shape.

## Using it: the recipe

1. Identify $\mu$ and $\sigma$ for a **single** observation.
2. For a mean: $\bar{X} \approx N(\mu, \sigma^2/n)$. For a sum: $S \approx N(n\mu, n\sigma^2)$.
3. Standardise: $Z = \dfrac{\text{value} - \text{mean}}{\text{SD}}$.
4. Read the probability from the standard normal table: $\Phi(1) \approx 0.8413$, $\Phi(1.645) \approx 0.95$, $\Phi(1.96) \approx 0.975$, $\Phi(2) \approx 0.9772$, $\Phi(3) \approx 0.99865$.

### Worked example 1: dice

Roll 100 dice. What is the probability that the total is more than 380?

- One die: $\mu = 3.5$, $\sigma^2 = \frac{35}{12} \approx 2.917$.
- Total: mean $350$, variance $100 \times 2.917 = 291.7$, SD $\approx 17.08$.
- $Z = (380 - 350)/17.08 \approx 1.76$.
- $P(Z > 1.76) \approx 1 - 0.9608 = $ **0.039**, about 4%.

### Worked example 2: normal approximation to the binomial

A fair coin is tossed 400 times. Estimate $P(\text{heads} \ge 220)$.

- Heads $\sim \text{Bin}(400, 0.5)$: mean $np = 200$, variance $np(1-p) = 100$, SD $= 10$.
- With the **continuity correction** (the count is a whole number, so "≥ 220" starts at 219.5): $Z = (219.5 - 200)/10 = 1.95$.
- $P(Z \ge 1.95) \approx 1 - 0.9744 = $ **0.026**.

```figure Each bar of the binomial stands on an interval of width 1 centred on a whole number, so the bars for 220 heads or more start at 219.5. Starting the normal area there (green line) almost exactly matches the true probability; starting at 220 cuts off half a bar.
<svg viewBox="0 0 560 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bars of the binomial distribution with n 400 and p one half for 210 to 230 heads, with the normal curve. The bars from 220 upwards are shaded, and their left edges start at 219.5, which is where the normal area should begin">
<rect width="560" height="285" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="50" y="65.7" width="22.9" height="149.3" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="72.9" y="80.6" width="22.9" height="134.4" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="95.7" y="95.2" width="22.9" height="119.8" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="118.6" y="109.2" width="22.9" height="105.8" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="141.4" y="122.6" width="22.9" height="92.4" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="164.3" y="135" width="22.9" height="80" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="187.1" y="146.5" width="22.9" height="68.5" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="210" y="156.9" width="22.9" height="58.1" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="232.9" y="166.3" width="22.9" height="48.7" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="255.7" y="174.5" width="22.9" height="40.5" rx="0" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="1"/>
<rect x="278.6" y="181.7" width="22.9" height="33.3" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="301.4" y="187.9" width="22.9" height="27.1" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="324.3" y="193.1" width="22.9" height="21.9" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="347.1" y="197.5" width="22.9" height="17.5" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="370" y="201.2" width="22.9" height="13.8" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="392.9" y="204.2" width="22.9" height="10.8" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="415.7" y="206.6" width="22.9" height="8.4" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="438.6" y="208.6" width="22.9" height="6.4" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="461.4" y="210.1" width="22.9" height="4.9" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="484.3" y="211.3" width="22.9" height="3.7" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<rect x="507.1" y="212.3" width="22.9" height="2.7" rx="0" fill="#fde3dd" stroke="#e8553a" stroke-width="1"/>
<polyline points="50,58.3 52.4,59.9 54.8,61.5 57.2,63 59.6,64.6 62,66.2 64.4,67.7 66.8,69.3 69.2,70.9 71.6,72.4 74,74 76.4,75.5 78.8,77.1 81.2,78.7 83.6,80.2 86,81.8 88.4,83.3 90.8,84.9 93.2,86.4 95.6,87.9 98,89.5 100.4,91 102.8,92.5 105.2,94 107.6,95.5 110,97 112.4,98.5 114.8,100 117.2,101.5 119.6,103 122,104.5 124.4,105.9 126.8,107.4 129.2,108.8 131.6,110.3 134,111.7 136.4,113.1 138.8,114.6 141.2,116 143.6,117.4 146,118.8 148.4,120.1 150.8,121.5 153.2,122.9 155.6,124.2 158,125.6 160.4,126.9 162.8,128.2 165.2,129.5 167.6,130.8 170,132.1 172.4,133.4 174.8,134.7 177.2,135.9 179.6,137.2 182,138.4 184.4,139.6 186.8,140.8 189.2,142 191.6,143.2 194,144.4 196.4,145.6 198.8,146.7 201.2,147.9 203.6,149 206,150.1 208.4,151.2 210.8,152.3 213.2,153.4 215.6,154.5 218,155.5 220.4,156.6 222.8,157.6 225.2,158.6 227.6,159.6 230,160.6 232.4,161.6 234.8,162.6 237.2,163.5 239.6,164.5 242,165.4 244.4,166.4 246.8,167.3 249.2,168.2 251.6,169.1 254,169.9 256.4,170.8 258.8,171.7 261.2,172.5 263.6,173.3 266,174.2 268.4,175 270.8,175.8 273.2,176.5 275.6,177.3 278,178.1 280.4,178.8 282.8,179.6 285.2,180.3 287.6,181 290,181.7 292.4,182.4 294.8,183.1 297.2,183.8 299.6,184.4 302,185.1 304.4,185.7 306.8,186.3 309.2,187 311.6,187.6 314,188.2 316.4,188.7 318.8,189.3 321.2,189.9 323.6,190.5 326,191 328.4,191.5 330.8,192.1 333.2,192.6 335.6,193.1 338,193.6 340.4,194.1 342.8,194.6 345.2,195.1 347.6,195.5 350,196 352.4,196.4 354.8,196.9 357.2,197.3 359.6,197.7 362,198.1 364.4,198.5 366.8,198.9 369.2,199.3 371.6,199.7 374,200.1 376.4,200.4 378.8,200.8 381.2,201.2 383.6,201.5 386,201.8 388.4,202.2 390.8,202.5 393.2,202.8 395.6,203.1 398,203.4 400.4,203.7 402.8,204 405.2,204.3 407.6,204.6 410,204.8 412.4,205.1 414.8,205.4 417.2,205.6 419.6,205.9 422,206.1 424.4,206.4 426.8,206.6 429.2,206.8 431.6,207 434,207.3 436.4,207.5 438.8,207.7 441.2,207.9 443.6,208.1 446,208.3 448.4,208.5 450.8,208.6 453.2,208.8 455.6,209 458,209.2 460.4,209.3 462.8,209.5 465.2,209.6 467.6,209.8 470,209.9 472.4,210.1 474.8,210.2 477.2,210.4 479.6,210.5 482,210.6 484.4,210.8 486.8,210.9 489.2,211 491.6,211.1 494,211.2 496.4,211.4 498.8,211.5 501.2,211.6 503.6,211.7 506,211.8 508.4,211.9 510.8,212 513.2,212.1 515.6,212.2 518,212.2 520.4,212.3 522.8,212.4 525.2,212.5 527.6,212.6 530,212.7" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="50" y1="215" x2="530" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<text x="61.4" y="235" font-size="13" fill="#64748b" text-anchor="middle">210</text>
<text x="175.7" y="235" font-size="13" fill="#64748b" text-anchor="middle">215</text>
<text x="290" y="235" font-size="13" fill="#64748b" text-anchor="middle">220</text>
<text x="404.3" y="235" font-size="13" fill="#64748b" text-anchor="middle">225</text>
<text x="518.6" y="235" font-size="13" fill="#64748b" text-anchor="middle">230</text>
<line x1="278.6" y1="30" x2="278.6" y2="215" stroke="#15803d" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="284.6" y="45" font-size="13" fill="#15803d" text-anchor="start" font-weight="bold">start at 219.5</text>
<text x="290" y="272" font-size="13" fill="#1b2160" text-anchor="middle">exact 0.0255 · normal from 219.5: 0.0256 · normal from 220: 0.0228</text>
</g>
</svg>
```

A common rule of thumb: the normal approximation to the binomial is good when $np \ge 10$ and $n(1-p) \ge 10$ (some books use 5).

### Worked example 3: how big a sample?

Each measurement has standard deviation $\sigma = 4$. How many measurements are needed so that their mean is within 0.5 of the true value with probability 95%?

- We need $P(|\bar{X} - \mu| \le 0.5) \ge 0.95$, that is, $0.5 \ge 1.96 \, \sigma/\sqrt{n}$.
- So $\sqrt{n} \ge 1.96 \times 4 / 0.5 = 15.68$, and $n \ge 245.9$.
- Round **up**: **$n = 246$**. Rounding down would give slightly less than 95%.

### Worked example 4: rounding errors (ISI style)

A clerk adds 48 numbers after rounding each to the nearest integer. Each rounding error is uniform on $(-0.5, 0.5)$, independently. Estimate the probability that the total is off by more than 3.

- One error: mean 0, variance $\frac{1^2}{12} = \frac{1}{12}$ (the variance of a uniform on an interval of length $L$ is $L^2/12$).
- Total error: mean 0, variance $48/12 = 4$, SD 2.
- $P(|S| > 3) \approx P(|Z| > 1.5) = 2(1 - 0.9332) = $ **0.134**.

Each error is at most 0.5, so the total could in principle be off by 24, but errors of opposite signs cancel, and the CLT says by how much.

### Worked example 5: a skewed population

Waiting times at a counter are exponential with mean 2 minutes, so $\sigma = 2$ as well (for an exponential, the SD equals the mean). Over 64 customers, what is the chance that the average wait exceeds 2.5 minutes?

- Standard error: $2/\sqrt{64} = 0.25$.
- $Z = (2.5 - 2)/0.25 = 2$, so $P \approx 1 - 0.9772 = $ **0.023**.

The exponential is far from symmetric, but 64 observations are enough for the average to be close to normal. With only 4 customers the same calculation would be unreliable: the true distribution of the average is still visibly skewed.


## Confidence intervals, in one line

Since $\bar{X}$ is within $1.96$ standard errors of $\mu$ about 95% of the time, the interval

$$\bar{x} \pm 1.96 \, \frac{\sigma}{\sqrt{n}}$$

is an approximate **95% confidence interval** for $\mu$. If $\sigma$ is unknown, use the sample standard deviation $s$ (and, for small samples from a normal population, the $t$ distribution instead of 1.96).

## When the CLT does not apply

- **Infinite variance.** The average of independent **Cauchy** variables is again Cauchy, however large $n$ is: it never settles down.
- **Strong dependence.** If the observations are strongly linked, averaging doesn't cancel the randomness in the same way.
- **Small $n$ with a very skewed population.** "Large enough" depends on the shape: $n = 30$ is a common rule of thumb, but heavily skewed data may need more. Try the "Waiting times" population in the simulator at $n = 5$, 15 and 40.

Don't confuse the CLT with the **law of large numbers**, which only says $\bar{X}_n \to \mu$. The CLT says *how* it approaches: in a bell shape of width $\sigma / \sqrt{n}$.

## Test yourself

<details><summary>1. A population has mean 50 and standard deviation 12. What is the standard error of the mean of a sample of 36?</summary>

$12 / \sqrt{36} = $ **2**.
</details>

<details><summary>2. To halve the width of a confidence interval, by what factor must the sample size grow?</summary>

**4**, since the width is proportional to $1/\sqrt{n}$.
</details>

<details><summary>3. Each of 50 parcels weighs on average 2 kg with SD 0.5 kg, independently. Estimate P(total > 105 kg).</summary>

Total: mean 100, SD $0.5\sqrt{50} \approx 3.54$. $Z = 5/3.54 \approx 1.41$, so $P \approx 1 - 0.9207 = $ **0.079**.
</details>

<details><summary>4. True or false: the CLT says the population becomes normal as n grows.</summary>

**False.** The population never changes. It's the distribution of the **sample mean** that becomes approximately normal.
</details>
