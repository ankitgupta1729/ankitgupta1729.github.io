---
name: Finance, accounts, risk and compliance
icon: indian-rupee
order: 15
kinds: finance
line: Keep the numbers true, the risks visible and the rules kept.
titles: accountant, financial analyst, FP&A analyst, audit associate, credit analyst, risk analyst, KYC and AML analyst, compliance officer, tax associate and investment analyst
topics: finance/company-finance, finance/banking-and-money, finance/investing
tracks: interview-craft
lessons: simple-and-compound-interest, ratios-mixtures-averages, data-interpretation, indian-economy
role:
videos:
  - Om0Ohf4sz78 | Foundations of accounting and finance, IIT Madras | NPTEL-NOC IITM | PLyqSpQzTE6M8St2IrMox_srEJv8n-N55A
  - HdHlfiOAJyE | Finance Theory I, a full MIT course | MIT OpenCourseWare | PLUl4u3cNGP63B2lDhyKOsImI7FjCf6eDW
refs:
  - Institute of Chartered Accountants of India, with free study material | https://www.icai.org/
  - NSE Academy | https://www.nseindia.com/learn/nse-academy
  - SEBI's site for investors, with free lessons | https://investor.sebi.gov.in/
  - Reserve Bank of India, rules and reports | https://www.rbi.org.in/
  - Aswath Damodaran's free valuation material | https://pages.stern.nyu.edu/~adamodar/
---
## What the work is like

Every company needs to know what it earned, what it owes and what could go wrong. The work runs to a calendar: month end, quarter end, tax dates, audits. In calm weeks you improve things. In busy ones you close the books.

| Area | Typical work |
|---|---|
| Accounts | Bills, payments, reconciliation, month-end closing, GST and TDS returns |
| Financial planning and analysis | Budgets, forecasts, why the result differs from the plan |
| Audit | Checking whether the accounts can be trusted, inside the company or from outside |
| Credit and risk | Will this customer pay back? How much could we lose? |
| KYC, AML and compliance | Who is the customer, where does the money come from, are the rules kept? |
| Investment and research | What is this company worth? |

Banks' and consulting firms' offices in Bengaluru, Hyderabad, Pune, Gurugram and Mumbai hire many commerce graduates for these jobs, often with shifts that follow London or New York.

## What to learn, in order

1. **Bookkeeping that you can do in your sleep.** Debit and credit, journal, ledger, trial balance.
2. **The three statements,** and how one event moves through all of them.
3. **Excel, seriously.** SUMIFS, XLOOKUP, pivot tables, checks, and tidy models that another person can follow.
4. **Indian rules for your area.** GST, TDS, the Companies Act, Ind AS. Learn from official sites, because rates and dates change with every budget.
5. **Ratios and cash.** Profit is an opinion, cash is a fact.
6. **A system.** Tally for small firms, SAP or Oracle for large ones.
7. **Then your branch:** valuation, credit, audit standards, money laundering rules, or SQL and Power BI for analysis.

## Is the project worth it?

Money later is worth less than money now. Net present value puts them on the same day:

```python
flows = [-10_00_000, 3_00_000, 4_00_000, 4_50_000, 3_00_000]   # today, then four years
for rate in (0.08, 0.12, 0.18):
    npv = sum(c / (1 + rate) ** t for t, c in enumerate(flows))
    print(f"at {rate:.0%} the project is worth {npv:>10,.0f} rupees today")
```

At 12% it still adds value, and at 18% it doesn't. So the real question isn't the formula but the rate: how risky is this, and what else could the money do?

## A path for freshers: 12 weeks, two hours a day

- **Weeks 1 to 3:** accounting from the beginning. Keep the books of an invented shop for a month.
- **Weeks 4 and 5:** read the annual report of a company that you know. Find the sales, the profit, the cash from operations, and one thing that the auditor points out.
- **Weeks 6 and 7:** Excel, until you can build a small three-statement model with checks.
- **Weeks 8 and 9:** GST and TDS basics on the official portals, or KYC and AML if you aim for bank operations.
- **Weeks 10 to 12:** the questions here, aloud, and two pages of analysis on one company.

**Degrees and certificates:** CA is the strongest in India for accounts, audit and tax. CMA suits costs, CS company law, CFA investments, FRM risk. Each asks for years or much money, so choose by the work that you want and not by the sound. For many operations and KYC jobs a commerce degree and good Excel are enough.

## A path for experienced people

- **From accounts to analysis:** stop only reporting what happened, and explain why and what next.
- **From operations to risk or compliance:** learn the rule behind each check that you do today.
- **Towards technology:** SQL, Power BI and some Python make a finance person rare. See [Data analyst](/jobs/prepare/data-analyst).
- Prepare two stories with numbers: an error that you found, and a process that you made faster without losing control.

## How hiring usually goes

1. A test: arithmetic, Excel, accounting entries.
2. A technical talk on statements, ratios and your area.
3. A case: a company, a loan, a strange transaction.
4. The manager: accuracy, deadlines, honesty.
=== questions
## Accounting
Q: How are the three financial statements connected?
A: Profit from the profit and loss account goes into equity on the balance sheet. The cash flow statement starts with that profit, puts back what took no cash, such as depreciation, and adjusts for changes in stock, customers' and suppliers' balances. Its last line is the cash on the balance sheet. If they don't agree, something is wrong.
Q: Depreciation rises by ₹100. What happens, with a tax rate of 25%?
A: Profit before tax falls by 100, tax by 25, and profit after tax by 75. In the cash flow: start 75 lower, add back 100, so cash is **25 higher**, the saved tax. On the balance sheet: assets are 100 lower from depreciation and 25 higher in cash, so 75 lower. Equity is 75 lower. It balances.
Q: What is the difference between an accrual and a provision?
A: An accrual is a cost that we already have, with an amount nearly certain, such as December's electricity, for which the bill comes in January. A provision is for a duty that is likely, but whose amount or date is uncertain, such as repairs under warranty or a court case. Both follow the same idea: costs belong to the period that caused them.
Q: How do you reconcile a bank account?
A: Compare the cash book with the bank statement, line by line. Mark what agrees. What is left is usually timing (cheques not yet presented, money in transit), items that only the bank knows (charges, interest, direct credits), or errors. Enter the bank-only items, correct errors, explain the timing ones, and follow up anything old. Someone other than the person who pays should review it.
Q: A company shows good profit but has no cash. How can that be?
A: Customers haven't paid, so sales are in receivables. Stock has grown. It repaid loans or bought machines, neither of which is a cost in the profit account. Or the profit contains things that aren't cash, such as a gain on paper. I compare cash from operations with profit over several years. If profit is always far higher, I become careful.
## Analysis
Q: Which ratios would you look at before lending to a small company?
A: Can it pay soon: current ratio, and days until customers pay. Can it carry the debt: operating cash against interest and repayments, and debt against equity. Does it earn: margin over several years. And beyond ratios: does one customer make up half the sales, what do the GST returns and bank statements say, and has the owner paid earlier loans?
Q: Actual costs are 8% above budget. How do you explain it?
A: Split it. **Volume:** we made more, so costs should be higher. **Price:** materials or wages cost more for each unit. **Use:** we needed more material or hours for each unit. Then one-off items and timing. I report the two or three causes that make up most of it, say which will continue, and what the forecast for the year becomes.
Q: How would you value a company?
A: Two ways, and compare them. **By its own cash:** forecast the free cash, discount it at a rate that fits the risk, and add a value for the time after. **By others:** what do similar companies cost compared with profit or sales? Then I say which assumptions carry the result, usually growth and the rate, and show a range. A single exact number would be false comfort.
Q: What happens to bond prices when interest rates rise?
A: They fall. An old bond pays 6%, and new ones now pay 7%. Nobody takes the old one at full price, so its price falls until it returns as much as a new one. The longer the bond runs, the more it falls.
## Risk, KYC and audit
Q: What are the three stages of money laundering?
A: **Placement:** dirty money enters the system, such as cash in small deposits. **Layering:** it is moved often, across accounts, companies and countries, to hide where it came from. **Integration:** it returns looking clean, as property, a loan or a business's income. Controls try to catch it early, because after layering it is much harder.
Q: A customer's account shows ten cash deposits of ₹49,000 in two weeks. What do you think?
A: It looks as though someone is staying below ₹50,000, the amount at which a PAN is usually asked for. That is called structuring. It could also be honest, such as a shop's takings. I look at the customer's work, earlier pattern and where the money goes next, write down what I find, and report it to the responsible officer inside the bank. I don't warn the customer. That is forbidden.
Q: What is segregation of duties?
A: No one person can do all the steps of a payment: create the supplier, enter the bill, approve it, pay it, and reconcile the bank. With two or three people involved, a mistake is noticed and a fraud needs accomplices. In a tiny team, the owner can at least review the bank statement and new suppliers every month.
Q: Your manager asks you to book January's sale in December. What do you do?
A: I ask why, because perhaps the goods did leave in December. If not, I say that it belongs to January, show the delivery date and the rule, and offer what is honest: a note to management on the order in hand. I don't book it. If pressed, I go to the finance head or the whistle-blower channel. My name is on those entries.
=== quiz
? Depreciation goes up by 100 and tax is 30%. Cash:
- Falls by 100
- Falls by 70
+ Rises by 30
- Doesn't change
= Depreciation takes no cash, and it saves 30 in tax.
? ₹1,000 grows at 10% a year, compounded, for 2 years to:
- ₹1,200
+ ₹1,210
- ₹1,100
- ₹1,220
= 1,000 × 1.1 × 1.1.
? Which is a liability?
- Stock
- Money that customers owe us
+ Money that we owe suppliers
- Machinery
= Payables are what the company has to pay.
? Interest rates rise. The price of bonds already issued:
- Rises
+ Falls
- Stays the same
- Doubles
= New bonds pay more, so old ones are worth less.
? Current assets are ₹6 lakh and current liabilities ₹4 lakh. The current ratio is:
- 0.67
+ 1.5
- 2
- 10
= 6 ÷ 4.
? Moving dirty money through many accounts to hide its source is called:
- Placement
+ Layering
- Integration
- Hedging
= Each move makes the trail harder to follow.
? A company with high profit and little cash most likely has:
- Too many shareholders
+ Customers who haven't paid, or too much stock
- No sales
- Low depreciation
= Sales on credit count as profit before the money arrives.
? Why should two people be involved in a payment?
- It is faster
+ Mistakes and fraud are harder to hide
- It is a tax rule
- To save paper
= One person alone can hide their own error.
