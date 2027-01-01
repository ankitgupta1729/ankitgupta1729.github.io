---
name: Design, writing and content
icon: palette
order: 19
kinds: design
line: Make things that people understand at a glance, and enjoy using.
titles: UI/UX designer, product designer, UX researcher, graphic designer, visual designer, content writer, technical writer, copywriter, video editor and motion designer
topics: arts/architecture-and-design, arts/colour-and-seeing, literature/grammar-and-writing
tracks: interview-craft
lessons: verbal-ability-grammar, reading-comprehension
role:
videos:
  - zzhSFobLkYw | Figma Design for beginners, the official course | Figma | PLXDU_eVOJTx5IuSrbtanZHnDuPB3Hx0hq
refs:
  - Figma's own learning site | https://help.figma.com/
  - Laws of UX, the psychology behind good screens | https://lawsofux.com/
  - W3C, introduction to accessibility | https://www.w3.org/WAI/fundamentals/accessibility-intro/
  - Nielsen Norman Group, articles on usability | https://www.nngroup.com/articles/
  - Google's technical writing courses, free | https://developers.google.com/tech-writing
  - Material Design guidelines | https://m3.material.io/
---
## What the work is like

A designer decides what comes first on a screen, a writer decides what comes first in a sentence. Both remove things until only what helps is left. Much of the day is talking, sketching, showing and changing.

| Role | Does |
|---|---|
| UX or product designer | How something works: research, flows, screens, testing |
| UI or visual designer | How it looks: layout, colour, type, icons, a design system |
| UX researcher | Finds out what people do and need |
| Graphic designer | Posters, brands, packaging, social media |
| Content writer or copywriter | Articles, pages, advertisements |
| Technical writer | Manuals and guides that let others do something without asking |
| Video editor or motion designer | Films, animation, short clips |

Here the **portfolio** decides, not the degree. Two or three pieces of work that you can explain are better than twenty pictures.

## What to learn, in order

**Design**

1. **Seeing.** Size, distance, contrast, alignment, grouping. Copy good screens exactly, to learn with your hands.
2. **Type and colour.** One or two typefaces, few sizes, colour with a purpose.
3. **Figma.** Frames, auto layout, components, prototypes.
4. **Users.** Talks, sketches on paper, a test with five people.
5. **Everyone.** Contrast, size of buttons, keyboard, screen readers, slow phones, several languages.
6. **Working with developers.** States, empty screens, errors, what is hard to build.

**Writing**

1. **Short sentences with one thought.** Then cut a third.
2. **Structure.** The answer first, headings that say something, lists only for lists.
3. **Finding out,** with sources that you can name.
4. **The form:** search, mail, guides, buttons and error messages.
5. **Tools** such as Markdown, Git and a content system, for technical writing.

AI tools now make a first picture or text in seconds. So the value has moved to what comes before and after: the right question, taste, facts, and knowing why one version is better. Say openly where you used them.

## Can people read it?

Contrast isn't a matter of taste. The usual standard asks for at least 4.5 to 1 for normal text:

```python
def light(hex_colour):
    parts = [int(hex_colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in parts]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(a, b):
    hi, lo = sorted((light(a), light(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)

for text in ("#999999", "#767676", "#333333"):
    c = contrast(text, "#FFFFFF")
    print(f"{text} on white: {c:.1f} to 1, {'fine' if c >= 4.5 else 'too weak'}")
```

The light grey that looks so elegant on your monitor can't be read on a cheap phone in the sun.

## A path for freshers: 14 weeks, two hours a day

- **Weeks 1 to 3:** seeing and copying. One screen or one page of good writing each day.
- **Weeks 4 to 6:** your tool, until it no longer stands in your way.
- **Weeks 7 to 11:** one real project with one real person who has the problem: the booking book of a clinic, the menu of a canteen, the guide that nobody understands.
- **Weeks 12 and 13:** a second, smaller one, in a different style.
- **Week 14:** the portfolio. For each piece: the problem, who you asked, what you tried, what you threw away, the result.

## A path for experienced people

- Show decisions and effects: fewer support calls, more completed forms, a design system that three teams use.
- Say exactly what was yours in a team's work.
- Senior roles ask how you make others better, and how you argue for quality when time is short.

## How hiring usually goes

1. Your portfolio, seen for about a minute. So put the best piece first.
2. You present one or two projects.
3. A task, on the spot or at home. A fair one takes a few hours and isn't the company's real work. You may ask about both.
4. Talks with the team, a developer and a product manager.
=== questions
## Your work
Q: Take me through a project in your portfolio.
A: Five minutes, as a story: the problem and whose it was, what I found out, two directions that I tried and why one fell away, the final version, and what changed. I show a rough sketch and a mistake as well, because they show how I think. I stop at the decision that was hardest, and let them ask.
Q: What would you do differently today?
A: Have an honest answer ready for each piece: "I tested with friends, who already knew the idea. Today I'd find five strangers." It shows that you have grown since then. "Nothing" is the only wrong answer.
Q: How do you take criticism of your work?
A: I ask what goal it doesn't meet, since "I don't like the blue" usually hides something real, such as "it looks like our rival". I write it down without defending myself, and come back with a version or a reason. If two people contradict each other, I go back to the goal and the users, and not to the higher rank.
## Design
Q: What is the difference between UX and UI?
A: UX is whether people reach their aim, and how that feels: the steps, the words, the waiting. UI is the surface that they see and touch: layout, colour, buttons. A beautiful screen with a needless step is good UI and poor UX. They depend on each other, and on small teams one person does both.
Q: How would you improve the sign-up form of a banking app?
A: First I look at where people leave, and watch three to five of them try. Then I ask for each field: do we need it, and now? One column, clear labels above the fields, the right keyboard for numbers, and errors beside the field in plain words. I show progress, save what is filled in, and explain why we ask for the PAN at the moment we ask. Then I compare how many finish before and after.
Q: How many people do you need for a usability test?
A: For finding problems, about five of one kind of user, since the same things come up again and again. Then change, and test with five others. For numbers, such as "20% faster", you need many more. And it is better to test a paper sketch in the first week than a finished product in the tenth.
Q: How do you design for people who don't see well, or don't read well?
A: Contrast of at least 4.5 to 1, text that can grow, never colour alone for a meaning, labels that a screen reader can say, and buttons of a good size. Simple words, a known symbol beside them, the local language, and voice where it helps. I test with the screen reader on the phone switched on. What helps them helps everyone in the sun or in a hurry.
Q: A developer says that your design can't be built in time. What now?
A: I ask which part is expensive. Often it is one animation or a special table. We look for the version that keeps the purpose, and perhaps an existing component does it. I write down what we left out and why, for later. Next time I show the sketch on the first day.
## Writing
Q: Rewrite: "Kindly ensure that the document submission process is completed by you prior to the deadline."
A: "Please send your documents by 5 March." It says who, what and when, in seven words. The long one hides the date, the most important thing. In the test, explain what you cut and why.
Q: Write an error message for a failed payment.
A: "Your payment didn't go through, and no money was taken. Check the card number, or pay by UPI." First what happened, then the fear that everyone has, then what to do. No code, no blame, no joke. And I ask the developers whether it is true that no money was taken, since otherwise the sentence does harm.
Q: How do you write about a subject that you don't know?
A: I find the person who knows it and ask as a beginner. I read two or three first sources, not ten articles that copy each other. I write down what the reader wants to be able to do afterwards. After the draft, the expert checks the facts and a beginner checks whether it can be followed. Both find something.
Q: Do you use AI for your work?
A: Yes or no, with honesty. For example: "For ideas, for other headlines and for a first look at grammar. I check every fact at its source, and the structure and the final words are mine. I don't put a customer's confidential text into an open tool." Ask what their rule is.
=== quiz
? Which contrast does normal text need at least, by the usual standard?
- 2 to 1
- 3 to 1
+ 4.5 to 1
- 21 to 1
= 3 to 1 is enough only for large text.
? To find the main problems of a screen, you test first with about:
- 1 person
+ 5 people
- 100 people
- 1,000 people
= The same problems soon repeat, so change and test again.
? Which sentence is clearest?
- It is requested that the form be filled
- Filling of the form is to be done
+ Fill in the form by Friday
- Kindly do the needful
= It says what and by when, and speaks to the reader.
? What belongs in a portfolio?
- Everything you ever made
+ Two or three projects, with the reasons for your decisions
- Only the final pictures
- Certificates
= They want to see how you think.
? An error should be marked:
- With red colour only
+ With colour, a symbol and words beside the field
- At the top of the page only
- With a sound only
= Some people can't tell red from green.
? "I don't like it", says a manager. Best you ask:
- What colour do you want?
+ Which aim does it miss?
- Why not?, and defend it
- Nothing
= It leads from taste to something that you can work on.
? Good microcopy on the button that ends an order:
- Submit
- OK
+ Pay ₹499
- Click here
= It says exactly what will happen.
? When do you show a design to the developers?
- When it is finished
+ At the first sketch
- After the release
- Never
= They see early what is cheap and what is expensive.
