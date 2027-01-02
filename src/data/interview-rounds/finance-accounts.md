name: Finance, accounts, risk and compliance
icon: indian-rupee
role:
prep: finance-accounts
order: 15
line: Books that agree, analysis that helps someone decide, and the courage to say when something is wrong.

=== fresher
> Accounting basics without hesitation, Excel, and care with details.
- Test | accounting, aptitude, Excel | /interview/hr-round
- Technical round | entries, statements, ratios | /interview/interview-craft/explaining-simply
- HR | honesty, learning, exams beside the job | /interview/hr-round
~ hr-round/hr-introduce-yourself, interview-craft/explaining-simply, interview-craft/star-behavioural
## concepts
Q: What are the golden rules of accounting, and how do you book rent paid in cash?
A: Personal accounts: debit the receiver, credit the giver. Real accounts: debit what comes in, credit what goes out. Nominal accounts: debit expenses and losses, credit income and gains. Rent of ₹20,000 in cash: rent is an expense, so debit rent. Cash goes out, so credit cash. I'd also say it the modern way: an expense goes up and an asset goes down, so the two sides agree.
Q: What is the difference between capital and revenue expenditure?
A: Capital spending brings a benefit over several years, such as a machine or an extension. It goes to the balance sheet and becomes an expense bit by bit, through depreciation. Revenue spending keeps the business running now: repairs, rent, salaries. It reduces this year's profit at once. Booking a repair as an asset makes the profit look better than it is, which is why auditors look there.
## code
Q: In Excel, how do you find invoices that were paid twice?
A: I build a key from supplier, invoice number and amount, and count it: `=COUNTIFS(A:A,A2,B:B,B2,C:C,C2)`. Everything above 1 is looked at. Then a second look without the number, for same supplier, same amount and dates within a few days, because people type "INV-102" and "INV102". A pivot table gives the overview. I keep the original sheet untouched and work on a copy.

=== mid
> You close the month, explain differences and improve how it's done.
- Technical | closing, analysis, tax, controls | /interview/interview-craft/case-estimation
- Case | a company's numbers | /interview/interview-craft/case-estimation
- Manager | deadlines, other departments | /interview/leading/managerial-round
~ interview-craft/case-estimation, leading/managerial-round, sql/group-null-case
## concepts
Q: The month-end closing takes ten days. How do you bring it to five?
A: I write down each step with its days and who waits for whom. Usually the time goes into waiting for invoices and finding differences. So: reconcile large accounts each week, set a last day for invoices and estimate the rest, standard entries by themselves, and a limit below which we don't chase differences. We do in the last week what needn't wait for the month's end. I'd aim at eight days first. Speed without control would only move the work to the audit.
Q: Should we lease or buy a machine that costs ₹50 lakh?
A: I compare the cash over its life in today's money: price, tax effect of depreciation, repairs and resale value on one side, lease payments and their tax effect on the other. Then what numbers don't show: do we need the cash elsewhere, how fast does this technology age, who bears the risk of repair? I show how the answer changes if we use it three years and not seven. Often that decides.
## manager
Q: A department head presses you to approve an expense without a receipt. What do you do?
A: I stay friendly and firm: "I want to get this paid today. I need the receipt or a signed statement with the reason." I help them to get a copy. If it's against the rules, I can't approve it, whoever asks, and I point to the person who may allow an exception. I note it. If the same department has many such cases, that is a pattern, and I raise it.

=== senior
> Advice that changes decisions, and risks seen early.
- Case and depth | valuation, risk, regulation | /interview/interview-craft/case-estimation
- Leadership | partner to the business | /interview/leading
~ leading/planning-delivery, interview-craft/case-estimation, leading/incidents-decisions
## design
Q: How do you build a forecast that the management can trust?
A: From what drives the business, not from last year plus 10%. Customers × orders × price, people × pay. Each driver has an owner and a source. Three cases: expected, good and bad, each with its story. I compare forecast with reality every month and say where we were wrong, by driver. A forecast that shows its errors openly is trusted more than one that always claims to have been right.

=== lead
> Finance lead or controller.
- Leadership | team, controls, audits | /interview/leading/planning-delivery
~ leading/planning-delivery, leading/people-manager
## manager
Q: You find out that last quarter's reported numbers were wrong. What do you do?
A: First I make sure: how large, which periods, mistake or intention? I tell my superior the same day, and the auditors, as the rules require. We correct it properly and disclose it if it matters to readers of the accounts. I don't hide it in this quarter's figures. Then the cause: which control should have caught it? If someone asked me to keep silent, I'd refuse and use the official way to report it.

=== manager
> Finance head. Cash, trust and people.
- Leadership | strategy, investors, people | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## manager
Q: The company has cash for five months. What do you propose?
A: A weekly view of cash for the next 13 weeks, so that we speak about facts. Then money that comes in faster: late customers, advance payment for a discount. Then costs by effect on survival, the large ones first, and one clear cut rather than a small one each month. I talk with banks and investors now, because in month four we'd have to accept anything. Salaries and taxes come first. And I tell the founders openly at which date we'd have to stop.
