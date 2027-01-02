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
Q: A company makes a profit but has no cash. How can that be?
A: Profit counts a sale when it's made, and cash only when the money arrives. So the money may sit with customers who pay in 90 days, in a full store, in a machine bought this year, or it went to repay a loan, which isn't an expense at all. I'd open the cash flow statement: it begins with the profit and explains the way to the cash, in operations, investments and financing. A growing firm gets into this trouble often, because it pays for goods long before its customers pay.
Q: How are the balance sheet, the profit and loss account and the cash flow statement connected?
A: The profit and loss account covers a period, and what is left at its end goes into equity on the balance sheet, which shows one day. The cash flow statement explains why cash changed between two balance sheets. A quick test that interviewers like: depreciation rises by ₹10 lakh, with tax at 25%. Profit falls by ₹7.5 lakh. Cash rises by ₹2.5 lakh, since less tax is paid and depreciation itself costs no money. On the balance sheet machines fall by 10, cash rises by 2.5 and equity falls by 7.5, so both sides agree.
## code
Q: In Excel, how do you find invoices that were paid twice?
A: I build a key from supplier, invoice number and amount, and count it: `=COUNTIFS(A:A,A2,B:B,B2,C:C,C2)`. Everything above 1 is looked at. Then a second look without the number, for same supplier, same amount and dates within a few days, because people type "INV-102" and "INV102". A pivot table gives the overview. I keep the original sheet untouched and work on a copy.
## hr
Q: You're preparing for a professional exam. How will you manage it beside the job?
A: With a plan, and no promise that you can't keep. "My next exam is in May. I study from six to eight in the morning and on Sundays, and I did this during my internship for eight months. I'd like ten days of leave before the exam, and I'd plan it outside the closing days." Ask how others in the team do it. Don't hide the exam, since it will show. For many employers it's a plus, if they see that month-end comes first.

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
Q: Customers pay after 75 days and it used to be 50. What do you do?
A: I check first whether it's all customers or three large ones, a single region, or invoices that went out late or wrong. Often we cause part of it: a missing order number, and the invoice waits at the customer. Then steps by cause: correct invoices on the day of delivery, a friendly call before the due date, a fixed series of reminders, and sales people who see what is overdue. For weak customers a limit or payment in advance. With sales of ₹36 crore a year, 25 days are about ₹2.5 crore that we'd have back in the bank.
## code
Q: A project costs ₹10 lakh and brings ₹4 lakh at the end of each of three years. At 10%, is it worth it?
A: I bring each payment to today's value and add them up. In Excel: `=NPV(10%,B2:B4)-1000000`, with the three payments in B2 to B4. The first payment isn't inside `NPV`, because the function counts its first value as one year away.
```python
cost, pay, r = 10, [4, 4, 4], 0.10                       # lakh rupees
print(round(-cost + sum(p / (1 + r) ** (i + 1) for i, p in enumerate(pay)), 3))   # -0.053
```
It comes to minus ₹5,300, so just not. The internal rate is about 9.7%. So close to zero, I'd look at how sure the ₹4 lakh are, and whether there is value left after year three, more than at the third digit.
## manager
Q: A department head presses you to approve an expense without a receipt. What do you do?
A: I stay friendly and firm: "I want to get this paid today. I need the receipt or a signed statement with the reason." I help them to get a copy. If it's against the rules, I can't approve it, whoever asks, and I point to the person who may allow an exception. I note it. If the same department has many such cases, that is a pattern, and I raise it.
Q: How do you explain a difference from the budget to someone who doesn't like numbers?
A: One sentence first: "We spent ₹8 lakh more than planned, and 6 of them come from one thing." Then that thing: more pieces, a higher price, or a cost that came earlier? Those three need different answers. I use one simple picture with the two or three largest steps, and leave the other forty lines at the back. I end with what happens next: will it grow, or come back next month? And I ask whether they see another reason, because they know their department better than my table does.

=== senior
> Advice that changes decisions, and risks seen early.
- Case and depth | valuation, risk, regulation | /interview/interview-craft/case-estimation
- Leadership | partner to the business | /interview/leading
~ leading/planning-delivery, interview-craft/case-estimation, leading/incidents-decisions
## concepts
Q: Two companies have the same profit. Which one is worth more?
A: The one whose profit is more certain, grows with less money, and turns into cash. So I ask how much capital each needs to grow, how much debt it carries, whether one customer brings half of the sales, and whether there was a single good event this year. A firm that earns ₹10 crore and must put back ₹8 crore into machines leaves much less for its owners than one that needs ₹2 crore. I'd value both by their expected cash and check the result against what similar firms are sold for, and say which assumption moves it most.
## design
Q: How do you build a forecast that the management can trust?
A: From what drives the business, not from last year plus 10%. Customers × orders × price, people × pay. Each driver has an owner and a source. Three cases: expected, good and bad, each with its story. I compare forecast with reality every month and say where we were wrong, by driver. A forecast that shows its errors openly is trusted more than one that always claims to have been right.
## manager
Q: The head of sales wants to book a large order in this quarter, but delivery is next month. What do you say?
A: "I understand that it matters for your target. But sales count when the customer has control of the goods, and that's next month. If I book it now, I make the accounts wrong, and I can't do that." Then I look for what is allowed: can a part really be delivered earlier, or can we show the signed order separately in our report? I write down the talk in two sentences. If pressure comes from higher up, I go to the head of finance or the audit committee. It's easier to stay firm in a small case than to explain a large one later.

=== lead
> Finance lead or controller.
- Leadership | team, controls, audits | /interview/leading/planning-delivery
~ leading/planning-delivery, leading/people-manager
## design
Q: How do you set up controls for payments in a company that has grown quickly?
A: The one who orders doesn't pay, and the one who creates a supplier doesn't release the money. Order, delivery and invoice must agree before payment. Limits by amount, two people above a certain sum. A change of a supplier's bank account is confirmed by calling a number that we already had, never the one in the mail, because this is a frequent fraud. Rights in the system follow the same rules and are checked twice a year. I begin with the large amounts, and test ten payments each month. Controls that take days are gone round, so they must be quick.
## manager
Q: You find out that last quarter's reported numbers were wrong. What do you do?
A: First I make sure: how large, which periods, mistake or intention? I tell my superior the same day, and the auditors, as the rules require. We correct it properly and disclose it if it matters to readers of the accounts. I don't hide it in this quarter's figures. Then the cause: which control should have caught it? If someone asked me to keep silent, I'd refuse and use the official way to report it.
Q: Your team works until midnight at every month-end. What do you change?
A: I write down for one closing what is done when, and by whom. Usually half of the last night is waiting, or repairing what came wrong from others. So I move work forward, give other departments a clear day with a reason, and let simple entries run by themselves. Each account has a second person who can do it, so that nobody must come in ill. We skip reports that no one reads, after asking. Then I tell the management which date is possible without nights. If it's always one day too early, that is a decision about people and not about effort.

=== manager
> Finance head. Cash, trust and people.
- Leadership | strategy, investors, people | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## design
Q: Equity or debt: how should a growing company pay for its expansion?
A: Debt is cheaper and leaves the owners in control, but it wants its money on fixed days. Equity waits, and costs a share of everything that comes. So I look at how steady the cash is. With regular income and a machine or building as security, a loan makes sense, as long as we can pay the interest several times over even in the bad case. For something new that may fail, equity is right. Often it's a mix. I'd raise money before we need it, compare the conditions and not only the rate, and keep a reserve of several months.
## manager
Q: The company has cash for five months. What do you propose?
A: A weekly view of cash for the next 13 weeks, so that we speak about facts. Then money that comes in faster: late customers, advance payment for a discount. Then costs by effect on survival, the large ones first, and one clear cut rather than a small one each month. I talk with banks and investors now, because in month four we'd have to accept anything. Salaries and taxes come first. And I tell the founders openly at which date we'd have to stop.
Q: The founder wants to buy a competitor, and you think the price is too high. How do you handle it?
A: I show what we must believe for the price to be right. "At ₹80 crore, we'd need their sales to double in four years and no key person to leave. Here is how often that happened in the past." I give the price at which I'd say yes, and ways to share the risk, such as paying a part later if results come. I name what I can't judge, for example the value of the technology. I say it clearly before the decision, in private first. If they still decide for it within the rules, I make the financing as safe as possible.
