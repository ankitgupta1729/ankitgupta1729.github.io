---
slug: cell-structure-and-biomolecules
title: The cell and the molecules it is made of
subject: Biology
unit: Cells, genes and evolution
exams: neet, iiser-nest
level: Class 11 to NEET level
summary: Why cells are small, how prokaryotic and eukaryotic cells are built, what each organelle does and how to tell them apart, and the chemistry of proteins, carbohydrates, lipids, nucleic acids and enzymes, with the numbers and exceptions NEET asks about.
refs:
  - NCERT Biology Class 11, Chapter 8 (Cell: The Unit of Life) and Chapter 9 (Biomolecules) | https://ncert.nic.in/textbook.php?kebo1=0-19
  - OpenStax Biology 2e, Chapter 4: Cell Structure | https://openstax.org/books/biology-2e/pages/4-introduction
  - OpenStax Biology 2e, Chapter 3: Biological Macromolecules | https://openstax.org/books/biology-2e/pages/3-introduction
  - Wikipedia: Fluid mosaic model | https://en.wikipedia.org/wiki/Fluid_mosaic_model
sims:
  - cell | Walk round an animal cell in 3D
---

## A puzzle to start: why is nothing alive made of one giant cell?

An elephant and an ant are made of cells of roughly the same size. The elephant simply has more of them. Why doesn't evolution ever make a cell the size of a football?

Think of a cell as a small factory. Everything it needs (oxygen, sugar, salts) comes in through its outer membrane, and every waste product leaves the same way. The **surface** is the factory gate; the **volume** is the factory floor that needs feeding. Take a cube-shaped cell of side $a$:

$$\frac{\text{surface}}{\text{volume}} = \frac{6a^2}{a^3} = \frac{6}{a}.$$

A cube of side 1 µm has 6 µm² of gate for each µm³ of floor. Make it 10 µm and the ratio drops to 0.6; make it 100 µm and it is 0.06, a hundred times less gate per unit of floor. Big cells starve. That is why most cells stay between about 1 and 100 µm, why cells that must absorb a lot (intestinal cells, root hairs) are folded into fingers, and why the cells that break this rule (an egg, a long nerve cell) have special reasons.

```figure Cell sizes on a scale where each step is ten times bigger. Almost all cells sit in the narrow band between about 1 and 100 micrometres; the ostrich egg is the famous exception.
<svg viewBox="0 0 580 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logarithmic scale of cell sizes from Mycoplasma at 0.3 micrometres to an ostrich egg at about 15 centimetres">
<rect width="580" height="252" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="40.0" y1="150.0" x2="540.0" y2="150.0" stroke="#1b2160" stroke-width="2"/>
<line x1="40.0" y1="145.0" x2="40.0" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="40" y="174" font-size="13" text-anchor="middle" fill="#1b2160">0.1 µm</text>
<line x1="111.4" y1="145.0" x2="111.4" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="111" y="174" font-size="13" text-anchor="middle" fill="#1b2160">1 µm</text>
<line x1="182.9" y1="145.0" x2="182.9" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="183" y="174" font-size="13" text-anchor="middle" fill="#1b2160">10 µm</text>
<line x1="254.3" y1="145.0" x2="254.3" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="254" y="174" font-size="13" text-anchor="middle" fill="#1b2160">100 µm</text>
<line x1="325.7" y1="145.0" x2="325.7" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="326" y="174" font-size="13" text-anchor="middle" fill="#1b2160">1 mm</text>
<line x1="397.1" y1="145.0" x2="397.1" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="397" y="174" font-size="13" text-anchor="middle" fill="#1b2160">1 cm</text>
<line x1="468.6" y1="145.0" x2="468.6" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="469" y="174" font-size="13" text-anchor="middle" fill="#1b2160">10 cm</text>
<line x1="540.0" y1="145.0" x2="540.0" y2="155.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="540" y="174" font-size="13" text-anchor="middle" fill="#1b2160">1 m</text>
<rect x="111" y="128" width="143" height="20" fill="#dfe5ff" stroke="none"/>
<text x="183" y="142" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">most cells</text>
<line x1="132.9" y1="106.0" x2="132.9" y2="126.0" stroke="#15803d" stroke-width="2"/>
<circle cx="132.9" cy="126.0" r="4.0" fill="#15803d" stroke="#15803d" stroke-width="1.5"/>
<text x="133" y="100" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold">bacterium ~2 µm</text>
<line x1="171.8" y1="78.0" x2="171.8" y2="126.0" stroke="#e8553a" stroke-width="2"/>
<circle cx="171.8" cy="126.0" r="4.0" fill="#e8553a" stroke="#e8553a" stroke-width="1.5"/>
<text x="176" y="72" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold">red blood cell 7 µm</text>
<line x1="254.3" y1="50.0" x2="254.3" y2="126.0" stroke="#7c3aed" stroke-width="2"/>
<circle cx="254.3" cy="126.0" r="4.0" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.5"/>
<text x="254" y="44" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold">human egg ~0.1 mm</text>
<line x1="481.1" y1="106.0" x2="481.1" y2="126.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="481.1" cy="126.0" r="4.0" fill="#b7791f" stroke="#b7791f" stroke-width="1.5"/>
<text x="481" y="100" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">ostrich egg ~15 cm</text>
<line x1="74.1" y1="156.0" x2="74.1" y2="188.0" stroke="#e8553a" stroke-width="2"/>
<circle cx="74.1" cy="150.0" r="4.0" fill="#e8553a" stroke="#e8553a" stroke-width="1.5"/>
<text x="104" y="203" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">Mycoplasma 0.3 µm</text>
<text x="330" y="238" font-size="13" text-anchor="middle" fill="#64748b">long nerve cells: up to about a metre long, but very thin</text>
</g></svg>
```

The idea that every living thing is built from cells took time. Matthias Schleiden (1838, plants) and Theodor Schwann (1839, animals) proposed that organisms are made of cells, and Schwann noted the outer layer we now call the plasma membrane. Their theory could not say where new cells come from. Rudolf Virchow (1855) answered: *omnis cellula e cellula*, every cell comes from a pre-existing cell. The modern **cell theory** says:

1. all living organisms are made of cells and their products;
2. all cells arise from pre-existing cells.

> Viruses are not cells, and they are not counted as living in the five-kingdom scheme; they are the standard exam trap for "is everything living made of cells".

## Two plans: prokaryotic and eukaryotic cells

Every cell has a **plasma membrane**, **cytoplasm** and **ribosomes**. The big split is whether the DNA is fenced off.

| Feature | Prokaryotic (bacteria, blue-green algae, mycoplasma, PPLO) | Eukaryotic (protists, fungi, plants, animals) |
|---|---|---|
| Nucleus | No membrane; DNA lies in the **nucleoid** | True nucleus with a double-membrane envelope |
| Membrane-bound organelles | None | ER, Golgi, lysosomes, mitochondria, plastids, vacuoles |
| Ribosomes | **70S** (50S + 30S) | **80S** (60S + 40S) in cytoplasm; 70S inside mitochondria and chloroplasts |
| Extra DNA | Small circular **plasmids** (often carry antibiotic resistance) | Plasmids rare; DNA in mitochondria and chloroplasts |
| Typical size | 1 to 2 µm (mycoplasma about 0.3 µm) | 10 to 100 µm |

### The bacterial cell envelope

Most bacteria have a three-layered **cell envelope**: an outer **glycocalyx**, the **cell wall**, and the **plasma membrane**. The glycocalyx differs: a loose sheath is a **slime layer**; a thick, tough one is a **capsule**. Gram staining sorts bacteria by the wall: **Gram-positive** cells keep the stain, **Gram-negative** cells do not.

Other bacterial parts exams ask about:

- **Mesosome**: an infolding of the plasma membrane, said in NCERT to help in wall formation, DNA replication and distribution to daughter cells, respiration and secretion, and to increase membrane area. (Many microbiologists now think mesosomes are artefacts of how cells were prepared for the electron microscope. NCERT still teaches them, so learn them for the exam.)
- **Chromatophores**: membranous extensions in cyanobacteria that hold pigments.
- **Flagellum** (filament, hook and basal body) for swimming; **pili** and **fimbriae** for attachment, not movement.
- **Polysomes**: several ribosomes on one mRNA, translating it at the same time.
- **Inclusion bodies**: stored material, not membrane-bound (phosphate granules, cyanophycean granules, glycogen granules; **gas vacuoles** in some aquatic bacteria).

## The eukaryotic cell, organelle by organelle

The 3D model of an animal cell, listed with this lesson, lets you find each part as you read.

### The plasma membrane

The membrane is a **lipid bilayer**: phospholipids with their water-loving (polar) heads facing outward and water-fearing (non-polar) tails tucked inside. Proteins sit in it: **integral** proteins pass partly or fully through it; **peripheral** proteins sit on the surface. In the human red blood cell membrane, NCERT gives about **52% protein and 40% lipid**. Cholesterol is also present in animal membranes.

The **fluid mosaic model** of Singer and Nicolson (1972) says the lipids form a quasi-fluid sheet in which proteins drift sideways, like icebergs in a sea. This fluidity matters for cell growth, secretion, endocytosis, the formation of intercellular junctions and cell division.

```figure The fluid mosaic model. Phospholipid heads face the water on both sides and tails meet in the middle; integral proteins cross the bilayer, peripheral proteins sit on one face, and sugar chains face outward.
<svg viewBox="0 0 580 256" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A lipid bilayer with phospholipid heads facing outward on both sides, an integral protein spanning it, a peripheral protein on the inner face and a sugar chain on the outside">
<rect width="580" height="256" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="290" y="24" font-size="13" text-anchor="middle" fill="#64748b">outside the cell</text>
<line x1="27.0" y1="87.0" x2="27.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="33.0" y1="87.0" x2="33.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="30.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="27.0" y1="183.0" x2="27.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="33.0" y1="183.0" x2="33.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="30.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="47.0" y1="87.0" x2="47.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="53.0" y1="87.0" x2="53.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="50.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="47.0" y1="183.0" x2="47.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="53.0" y1="183.0" x2="53.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="50.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="67.0" y1="87.0" x2="67.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="73.0" y1="87.0" x2="73.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="70.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="67.0" y1="183.0" x2="67.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="73.0" y1="183.0" x2="73.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="70.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="87.0" y1="87.0" x2="87.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="93.0" y1="87.0" x2="93.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="90.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="87.0" y1="183.0" x2="87.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="93.0" y1="183.0" x2="93.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="90.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="107.0" y1="87.0" x2="107.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="113.0" y1="87.0" x2="113.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="110.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="107.0" y1="183.0" x2="107.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="113.0" y1="183.0" x2="113.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="110.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="127.0" y1="87.0" x2="127.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="133.0" y1="87.0" x2="133.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="130.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="127.0" y1="183.0" x2="127.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="133.0" y1="183.0" x2="133.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="130.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="147.0" y1="87.0" x2="147.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="153.0" y1="87.0" x2="153.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="150.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="147.0" y1="183.0" x2="147.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="153.0" y1="183.0" x2="153.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="150.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="167.0" y1="87.0" x2="167.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="173.0" y1="87.0" x2="173.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="170.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="167.0" y1="183.0" x2="167.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="173.0" y1="183.0" x2="173.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="170.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="267.0" y1="87.0" x2="267.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="273.0" y1="87.0" x2="273.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="270.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="267.0" y1="183.0" x2="267.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="273.0" y1="183.0" x2="273.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="270.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="287.0" y1="87.0" x2="287.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="293.0" y1="87.0" x2="293.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="290.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="287.0" y1="183.0" x2="287.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="293.0" y1="183.0" x2="293.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="290.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="307.0" y1="87.0" x2="307.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="313.0" y1="87.0" x2="313.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="310.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="307.0" y1="183.0" x2="307.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="313.0" y1="183.0" x2="313.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="310.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="327.0" y1="87.0" x2="327.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="333.0" y1="87.0" x2="333.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="330.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="327.0" y1="183.0" x2="327.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="333.0" y1="183.0" x2="333.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="330.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="347.0" y1="87.0" x2="347.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="353.0" y1="87.0" x2="353.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="350.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="347.0" y1="183.0" x2="347.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="353.0" y1="183.0" x2="353.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="350.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="407.0" y1="87.0" x2="407.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="413.0" y1="87.0" x2="413.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="410.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="407.0" y1="183.0" x2="407.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="413.0" y1="183.0" x2="413.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="410.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="427.0" y1="87.0" x2="427.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="433.0" y1="87.0" x2="433.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="430.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="427.0" y1="183.0" x2="427.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="433.0" y1="183.0" x2="433.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="430.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="447.0" y1="87.0" x2="447.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="453.0" y1="87.0" x2="453.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="450.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="447.0" y1="183.0" x2="447.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="453.0" y1="183.0" x2="453.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="450.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="467.0" y1="87.0" x2="467.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="473.0" y1="87.0" x2="473.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="470.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="467.0" y1="183.0" x2="467.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="473.0" y1="183.0" x2="473.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="470.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="487.0" y1="87.0" x2="487.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<line x1="493.0" y1="87.0" x2="493.0" y2="128.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="490.0" cy="80.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="487.0" y1="183.0" x2="487.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<line x1="493.0" y1="183.0" x2="493.0" y2="142.0" stroke="#b7791f" stroke-width="2"/>
<circle cx="490.0" cy="190.0" r="7.0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<path d="M180 60 Q175 135 180 210 L250 210 Q255 135 250 60 Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
<text x="215" y="140" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold">integral</text>
<text x="215" y="156" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold">protein</text>
<path d="M360 172 Q375 150 390 172 Q400 200 375 214 Q350 205 360 172 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="445" y="232" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold">peripheral protein</text>
<line x1="392.0" y1="214.0" x2="420.0" y2="224.0" stroke="#15803d" stroke-width="1.5"/>
<path d="M200 60 L205 48 L195 38 L205 28 L198 18" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="205.0" cy="48.0" r="4.0" fill="#e8553a" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="195.0" cy="38.0" r="4.0" fill="#e8553a" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="205.0" cy="28.0" r="4.0" fill="#e8553a" stroke="#e8553a" stroke-width="1.5"/>
<text x="85" y="44" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">sugar chain (glycoprotein)</text>
<line x1="165.0" y1="44.0" x2="190.0" y2="40.0" stroke="#e8553a" stroke-width="1.5"/>
<text x="560" y="62" font-size="13" text-anchor="end" fill="#2a3bd1" font-weight="bold">polar heads</text>
<text x="560" y="135" font-size="13" text-anchor="end" fill="#b7791f" font-weight="bold">non-polar</text>
<text x="560" y="151" font-size="13" text-anchor="end" fill="#b7791f" font-weight="bold">tails</text>
<text x="290" y="244" font-size="13" text-anchor="middle" fill="#64748b">cytoplasm</text>
</g></svg>
```

The membrane is **selectively permeable**. Movement without energy (down a concentration gradient) is **passive transport**: simple diffusion for small neutral molecules, **osmosis** for water, and carrier proteins for polar molecules that cannot cross the non-polar core. Moving against a gradient needs ATP: **active transport**, the classic example being the **Na⁺/K⁺ pump**.

### Cell wall (plants, fungi)

Plants have a cellulose wall; fungi use **chitin**; algae use cellulose, galactans, mannans and minerals such as calcium carbonate. A young plant cell makes a thin **primary wall** that can grow; a **secondary wall** forms on its inner side (towards the membrane) as the cell matures. The **middle lamella**, mainly calcium pectate, glues neighbouring cells. **Plasmodesmata** pass through walls and join the cytoplasm of neighbouring cells.

### The endomembrane system

Four organelles work as one supply chain because their jobs are coordinated: **ER, Golgi complex, lysosomes and vacuoles**. Mitochondria, chloroplasts and peroxisomes are **not** part of it, because their functions are not coordinated with these.

- **Endoplasmic reticulum (ER)**: a network of tubules. **Rough ER** has ribosomes on it and makes and secretes proteins; it is extensive in cells that secrete protein. **Smooth ER** has none and is the main site of **lipid synthesis**; in animal cells it makes steroid hormones.
- **Golgi apparatus** (Camillo Golgi, 1898): stacks of flat discs called **cisternae**, with a **cis** (forming) face towards the ER and a **trans** (maturing) face away from it. It packages materials for delivery, and is where **glycoproteins and glycolipids** are formed.
- **Lysosomes**: bags of hydrolytic enzymes (lipases, proteases, carbohydrases) that work best at **acidic pH**. They are formed by the Golgi.
- **Vacuoles**: in plants they can occupy up to 90% of the cell volume. The membrane is the **tonoplast**, which pumps ions into the vacuole against their gradient, so the cell sap is far more concentrated than the cytoplasm. Amoeba has a **contractile vacuole** for osmoregulation and excretion; protists use **food vacuoles**.

### Mitochondria

Each mitochondrion has two membranes: a smooth outer one and an inner one folded into **cristae** that face the **matrix**. They are the sites of aerobic respiration and make ATP, hence "powerhouses". The matrix holds a single circular DNA, a few RNA molecules, **70S ribosomes** and the components for protein synthesis. Mitochondria divide by **fission**. NCERT sizes: about 0.2 to 1.0 µm across (average 0.5 µm) and 1.0 to 4.1 µm long.

### Plastids

Found in plant cells and euglenoids. **Chloroplasts** hold chlorophyll and carotenoids and carry out photosynthesis; **chromoplasts** hold carotenoids (the orange and yellow of fruits and petals); **leucoplasts** are colourless stores: **amyloplasts** (starch, as in potato), **elaioplasts** (oils and fats) and **aleuroplasts** (proteins).

A chloroplast has two membranes enclosing the **stroma**, in which flattened sacs called **thylakoids** are stacked into **grana**, linked by **stroma lamellae**. The stroma has the enzymes for making sugar, plus circular DNA and 70S ribosomes. Mitochondria and chloroplasts both carry their own DNA and 70S ribosomes, which is the evidence behind the idea that both descend from bacteria taken in long ago (the endosymbiont theory, accepted by modern biology).

### Ribosomes, cytoskeleton, cilia and centrioles

- **Ribosomes** (George Palade saw them as dense particles, 1953) are made of RNA and protein, with no membrane. "S" is the Svedberg unit, a measure of how fast a particle settles in a centrifuge, which depends on shape as well as mass. That is why 50S + 30S makes 70S, not 80S.
- The **cytoskeleton** is a network of microtubules, microfilaments and intermediate filaments: support, movement and keeping the cell's shape.
- **Cilia** (short, many) and **flagella** (longer, few) of eukaryotes have a core called the **axoneme**: nine doublets of microtubules round a central pair, the **9 + 2** pattern. They grow from a **basal body**, which is built like a centriole. Prokaryotic flagella are completely different in structure.
- **Centrioles**: two cylinders at right angles, together the **centrosome**. Each has nine peripheral **triplets** of tubulin in a cartwheel, with a central hub, so the pattern is **9 + 0**. They form the spindle in animal cell division.

### The nucleus

Robert Brown described it in 1831. The **nuclear envelope** has two membranes with a perinuclear space between them, and **nuclear pores** through which RNA and protein pass. Inside are **nucleoli** (sites of active ribosomal RNA synthesis, larger and more numerous in cells that make a lot of protein) and **chromatin**, which condenses into chromosomes during division. Mature mammalian red blood cells and plant sieve tube cells have no nucleus.

A chromosome has a **centromere** holding two chromatids, with disc-shaped **kinetochores** on its sides. By centromere position:

| Name | Centromere | Arms |
|---|---|---|
| Metacentric | in the middle | two equal arms |
| Sub-metacentric | slightly off centre | one shorter arm |
| Acrocentric | close to one end | one very short, one very long |
| Telocentric | at the end | one arm |

Some chromosomes have a **satellite**, a small piece beyond a non-staining **secondary constriction**.

**Microbodies** are small single-membrane vesicles with enzymes, found in both plant and animal cells (peroxisomes and glyoxysomes are examples).

## The molecules of life

### How do we know what a cell is made of?

Grind living tissue in **trichloroacetic acid** and filter it. The **acid-soluble pool** (filtrate) holds small molecules of molecular weight under about 1,000 daltons: amino acids, sugars, nucleotides. The **acid-insoluble fraction** (retentate) holds the big ones, proteins, nucleic acids and polysaccharides, plus lipids. Lipids are small (rarely above 800 Da) but turn up in the insoluble fraction because, when the tissue is ground, the membranes break into vesicles that do not dissolve. So the insoluble fraction is close to the composition of the cytoplasm's macromolecules, and the soluble pool is close to the cytoplasmic small molecules.

By weight, **water** is the most abundant compound in a cell (NCERT: 70 to 90%). Among macromolecules, **proteins** are the most abundant.

### Amino acids and proteins

An amino acid has, on one carbon (the α-carbon), an amino group, a carboxyl group, a hydrogen and a variable group **R**. Twenty kinds occur in proteins. They are grouped by R: acidic (glutamic acid), basic (lysine), neutral (valine), aromatic (tyrosine, phenylalanine, tryptophan). An amino acid in solution is a **zwitterion** at a certain pH, carrying both a positive and a negative charge.

Amino acids join by a **peptide bond** between the carboxyl of one and the amino of the next, with loss of water. Protein structure has four levels:

1. **Primary**: the sequence of amino acids, read from the N-terminal to the C-terminal end.
2. **Secondary**: local folding, mostly the right-handed **α-helix** (and β-sheets).
3. **Tertiary**: the whole chain folded into a 3D shape, which gives the protein its biological activity.
4. **Quaternary**: several chains (subunits) together. Adult human **haemoglobin** has four: two α and two β.

Two records worth knowing: **collagen** is the most abundant protein in the animal world, and **RuBisCO** is the most abundant protein in the whole biosphere. Essential amino acids must come from the diet; non-essential ones the body can make.

### Carbohydrates

Simple sugars (glucose, ribose) join by **glycosidic bonds** into polysaccharides.

- **Starch**: the plant store. Its helices can trap iodine, giving the **blue colour** of the starch test.
- **Glycogen**: the animal store, more branched.
- **Cellulose**: a straight polymer of glucose that forms plant walls; it has no helices, so it **gives no colour with iodine**. Paper and cotton are cellulose.
- **Inulin**: a polymer of fructose.
- **Chitin**: the exoskeleton of arthropods, and fungal walls; a complex polysaccharide containing amino sugars.

In a polysaccharide chain, the end drawn on the right is the **reducing end** and the left end the non-reducing end.

### Lipids

Lipids are generally insoluble in water. A **fatty acid** is a carboxyl group on a hydrocarbon chain. Palmitic acid has 16 carbons counting the carboxyl carbon; arachidonic acid has 20. Fatty acids are **saturated** (no double bonds) or **unsaturated** (one or more C=C). Glycerol is trihydroxy propane. Fatty acids esterified with glycerol give mono-, di- and **triglycerides** (fats and oils; oils have lower melting points and stay liquid in winter). A **phospholipid** carries a phosphate and a further group such as choline (**lecithin**). Neural tissue has lipids with more complex structures.

### Nucleic acids

A **nucleotide** = nitrogenous base + pentose sugar + phosphate. The sugar plus base alone is a **nucleoside**.

- Purines (two rings): adenine, guanine. Pyrimidines (one ring): cytosine, thymine (DNA only), uracil (RNA only).
- DNA has deoxyribose; RNA has ribose.
- Nucleotides are linked by **phosphodiester bonds** (3′ carbon of one sugar to the 5′ carbon of the next).

In the Watson-Crick B-form of DNA, two antiparallel strands wind into a right-handed helix; A pairs with T by two hydrogen bonds, G with C by three; one turn has about **10 base pairs** and a pitch of about **3.4 nm**, so neighbouring pairs are about 0.34 nm apart. The [molecular basis of inheritance](/lessons/molecular-basis-of-inheritance) lesson takes this further.

### Primary and secondary metabolites

Compounds found in all organisms, with known roles in normal physiology, are **primary metabolites** (amino acids, sugars). Plants, fungi and microbes also make **secondary metabolites**: pigments (carotenoids, anthocyanins), alkaloids (morphine, codeine), terpenoids (monoterpenes, diterpenes), essential oils (lemongrass oil), toxins (abrin, ricin), lectins (concanavalin A), drugs (vinblastine, curcumin), polymeric substances (rubber, gums, cellulose). Many have human uses.

### The living state

Biomolecules are constantly made and broken down. These chemical changes are **metabolism**, and they run as **metabolic pathways**, each step catalysed by an enzyme. Pathways that build up (and use energy) are **anabolic**; those that break down (and release it) are **catabolic**. The living state is a non-equilibrium steady state that can do work, and it keeps going because metabolism keeps it away from equilibrium.

## Enzymes: how cells make reactions fast

An enzyme is a biological catalyst, almost always a protein (some nucleic acids act as catalysts too; these are **ribozymes**). It has an **active site**, a crevice into which the **substrate** fits.

### Why a catalyst speeds things up

A reaction must climb an energy hill, the **activation energy**, before it can run downhill to the products. The enzyme does not change the start or end energy; it lowers the hill. The sequence is: substrate binds to form the **enzyme-substrate complex** (ES), which is short-lived; the substrate changes shape into a transition state; products form and are released; the enzyme is free to bind another substrate. A classic example is **carbonic anhydrase**, which NCERT says speeds the reaction of carbon dioxide with water about **10 million times**.

### What changes the rate

- **Temperature and pH**: each enzyme has an **optimum**. Low temperature makes it temporarily inactive; high temperature **denatures** it (some enzymes from organisms in hot springs and hydrothermal vents survive up to 80 to 90 °C).
- **Substrate concentration**: the rate rises with substrate and then levels off at $V_{max}$, because all enzyme molecules are busy. The curve is a rectangular hyperbola, the **Michaelis-Menten** curve:

$$v = \frac{V_{max}[S]}{K_m + [S]}.$$

$K_m$ is the substrate concentration at which the rate is half of $V_{max}$. A small $K_m$ means the enzyme grabs its substrate even when there is little of it.

- **Inhibitors**: a **competitive inhibitor** looks like the substrate and competes for the active site. The classic case is **malonate** inhibiting **succinic dehydrogenase**, because malonate resembles succinate. Adding more substrate outcompetes it, so $V_{max}$ is unchanged but the apparent $K_m$ rises. Competitive inhibitors are used to control bacterial pathogens.

```figure Reaction rate against substrate concentration, computed from the Michaelis-Menten equation with Vmax 100 and Km 2 mM. A competitive inhibitor (coral) shifts the curve right: the same Vmax is reached, but only at higher substrate.
<svg viewBox="0 0 580 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Michaelis-Menten curves of rate against substrate: without inhibitor half Vmax is at 2 millimolar, with a competitive inhibitor at 6 millimolar; both approach Vmax of 100">
<rect width="580" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="70.0" y1="250.0" x2="540.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70.0" y1="250.0" x2="70.0" y2="40.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70.0" y1="250.0" x2="70.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="70" y="270" font-size="13" text-anchor="middle" fill="#1b2160">0</text>
<line x1="187.5" y1="250.0" x2="187.5" y2="255.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="188" y="270" font-size="13" text-anchor="middle" fill="#1b2160">5</text>
<line x1="305.0" y1="250.0" x2="305.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="305" y="270" font-size="13" text-anchor="middle" fill="#1b2160">10</text>
<line x1="422.5" y1="250.0" x2="422.5" y2="255.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="422" y="270" font-size="13" text-anchor="middle" fill="#1b2160">15</text>
<line x1="540.0" y1="250.0" x2="540.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="540" y="270" font-size="13" text-anchor="middle" fill="#1b2160">20</text>
<line x1="65.0" y1="250.0" x2="70.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="255" font-size="13" text-anchor="end" fill="#1b2160">0</text>
<line x1="65.0" y1="202.3" x2="70.0" y2="202.3" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="207" font-size="13" text-anchor="end" fill="#1b2160">25</text>
<line x1="65.0" y1="154.5" x2="70.0" y2="154.5" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="160" font-size="13" text-anchor="end" fill="#1b2160">50</text>
<line x1="65.0" y1="106.8" x2="70.0" y2="106.8" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="112" font-size="13" text-anchor="end" fill="#1b2160">75</text>
<line x1="65.0" y1="59.1" x2="70.0" y2="59.1" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="64" font-size="13" text-anchor="end" fill="#1b2160">100</text>
<text x="305" y="290" font-size="14" text-anchor="middle" fill="#1b2160">substrate concentration [S] (mM)</text>
<text x="25" y="145" font-size="14" text-anchor="middle" fill="#1b2160" transform="rotate(-90 25 145)">rate v</text>
<line x1="70.0" y1="59.1" x2="540.0" y2="59.1" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="540" y="51" font-size="13" text-anchor="end" fill="#64748b">Vmax = 100</text>
<polyline points="70.0,250.0 72.3,240.9 74.7,232.6 77.0,225.1 79.4,218.2 81.8,211.8 84.1,205.9 86.5,200.5 88.8,195.5 91.2,190.8 93.5,186.4 95.9,182.3 98.2,178.4 100.5,174.8 102.9,171.4 105.2,168.2 107.6,165.2 110.0,162.3 112.3,159.6 114.7,157.0 117.0,154.5 119.3,152.2 121.7,150.0 124.1,147.9 126.4,145.9 128.8,143.9 131.1,142.1 133.4,140.3 135.8,138.6 138.2,137.0 140.5,135.5 142.8,134.0 145.2,132.5 147.6,131.1 149.9,129.8 152.2,128.5 154.6,127.3 156.9,126.1 159.3,124.9 161.7,123.8 164.0,122.7 166.4,121.7 168.7,120.7 171.1,119.7 173.4,118.8 175.8,117.8 178.1,116.9 180.4,116.1 182.8,115.2 185.2,114.4 187.5,113.6 189.9,112.9 192.2,112.1 194.6,111.4 196.9,110.7 199.2,110.0 201.6,109.3 204.0,108.7 206.3,108.0 208.7,107.4 211.0,106.8 213.4,106.2 215.7,105.7 218.1,105.1 220.4,104.5 222.8,104.0 225.1,103.5 227.5,103.0 229.8,102.5 232.2,102.0 234.5,101.5 236.9,101.0 239.2,100.6 241.6,100.1 243.9,99.7 246.2,99.3 248.6,98.9 251.0,98.5 253.3,98.1 255.7,97.7 258.0,97.3 260.4,96.9 262.7,96.5 265.1,96.2 267.4,95.8 269.8,95.5 272.1,95.1 274.5,94.8 276.8,94.4 279.1,94.1 281.5,93.8 283.9,93.5 286.2,93.2 288.6,92.9 290.9,92.6 293.2,92.3 295.6,92.0 298.0,91.7 300.3,91.4 302.6,91.2 305.0,90.9 307.4,90.6 309.7,90.4 312.1,90.1 314.4,89.9 316.8,89.6 319.1,89.4 321.5,89.2 323.8,88.9 326.2,88.7 328.5,88.5 330.9,88.2 333.2,88.0 335.6,87.8 337.9,87.6 340.2,87.4 342.6,87.2 345.0,87.0 347.3,86.8 349.6,86.6 352.0,86.4 354.4,86.2 356.7,86.0 359.1,85.8 361.4,85.6 363.8,85.4 366.1,85.2 368.4,85.1 370.8,84.9 373.2,84.7 375.5,84.5 377.9,84.4 380.2,84.2 382.6,84.0 384.9,83.9 387.2,83.7 389.6,83.6 392.0,83.4 394.3,83.3 396.7,83.1 399.0,83.0 401.4,82.8 403.7,82.7 406.1,82.5 408.4,82.4 410.8,82.2 413.1,82.1 415.5,82.0 417.8,81.8 420.1,81.7 422.5,81.6 424.9,81.4 427.2,81.3 429.6,81.2 431.9,81.0 434.2,80.9 436.6,80.8 438.9,80.7 441.3,80.5 443.7,80.4 446.0,80.3 448.4,80.2 450.7,80.1 453.1,80.0 455.4,79.8 457.8,79.7 460.1,79.6 462.4,79.5 464.8,79.4 467.2,79.3 469.5,79.2 471.9,79.1 474.2,79.0 476.6,78.9 478.9,78.8 481.2,78.7 483.6,78.6 485.9,78.5 488.3,78.4 490.7,78.3 493.0,78.2 495.4,78.1 497.7,78.0 500.1,77.9 502.4,77.8 504.8,77.7 507.1,77.6 509.4,77.5 511.8,77.4 514.2,77.4 516.5,77.3 518.9,77.2 521.2,77.1 523.5,77.0 525.9,76.9 528.2,76.8 530.6,76.8 533.0,76.7 535.3,76.6 537.7,76.5 540.0,76.4" fill="none" stroke="#2a3bd1" stroke-width="3"/>
<polyline points="70.0,250.0 72.3,246.9 74.7,243.8 77.0,240.9 79.4,238.1 81.8,235.3 84.1,232.6 86.5,230.1 88.8,227.5 91.2,225.1 93.5,222.7 95.9,220.4 98.2,218.2 100.5,216.0 102.9,213.9 105.2,211.8 107.6,209.8 110.0,207.9 112.3,205.9 114.7,204.1 117.0,202.3 119.3,200.5 121.7,198.8 124.1,197.1 126.4,195.5 128.8,193.9 131.1,192.3 133.4,190.8 135.8,189.3 138.2,187.8 140.5,186.4 142.8,185.0 145.2,183.6 147.6,182.3 149.9,180.9 152.2,179.7 154.6,178.4 156.9,177.2 159.3,176.0 161.7,174.8 164.0,173.6 166.4,172.5 168.7,171.4 171.1,170.3 173.4,169.2 175.8,168.2 178.1,167.2 180.4,166.1 182.8,165.2 185.2,164.2 187.5,163.2 189.9,162.3 192.2,161.4 194.6,160.5 196.9,159.6 199.2,158.7 201.6,157.8 204.0,157.0 206.3,156.2 208.7,155.3 211.0,154.5 213.4,153.8 215.7,153.0 218.1,152.2 220.4,151.5 222.8,150.7 225.1,150.0 227.5,149.3 229.8,148.6 232.2,147.9 234.5,147.2 236.9,146.5 239.2,145.9 241.6,145.2 243.9,144.6 246.2,143.9 248.6,143.3 251.0,142.7 253.3,142.1 255.7,141.5 258.0,140.9 260.4,140.3 262.7,139.8 265.1,139.2 267.4,138.6 269.8,138.1 272.1,137.5 274.5,137.0 276.8,136.5 279.1,136.0 281.5,135.5 283.9,134.9 286.2,134.4 288.6,134.0 290.9,133.5 293.2,133.0 295.6,132.5 298.0,132.0 300.3,131.6 302.6,131.1 305.0,130.7 307.4,130.2 309.7,129.8 312.1,129.4 314.4,128.9 316.8,128.5 319.1,128.1 321.5,127.7 323.8,127.3 326.2,126.9 328.5,126.5 330.9,126.1 333.2,125.7 335.6,125.3 337.9,124.9 340.2,124.5 342.6,124.2 345.0,123.8 347.3,123.4 349.6,123.1 352.0,122.7 354.4,122.4 356.7,122.0 359.1,121.7 361.4,121.3 363.8,121.0 366.1,120.7 368.4,120.3 370.8,120.0 373.2,119.7 375.5,119.4 377.9,119.1 380.2,118.8 382.6,118.4 384.9,118.1 387.2,117.8 389.6,117.5 392.0,117.2 394.3,116.9 396.7,116.7 399.0,116.4 401.4,116.1 403.7,115.8 406.1,115.5 408.4,115.2 410.8,115.0 413.1,114.7 415.5,114.4 417.8,114.2 420.1,113.9 422.5,113.6 424.9,113.4 427.2,113.1 429.6,112.9 431.9,112.6 434.2,112.4 436.6,112.1 438.9,111.9 441.3,111.6 443.7,111.4 446.0,111.2 448.4,110.9 450.7,110.7 453.1,110.5 455.4,110.2 457.8,110.0 460.1,109.8 462.4,109.6 464.8,109.3 467.2,109.1 469.5,108.9 471.9,108.7 474.2,108.5 476.6,108.3 478.9,108.0 481.2,107.8 483.6,107.6 485.9,107.4 488.3,107.2 490.7,107.0 493.0,106.8 495.4,106.6 497.7,106.4 500.1,106.2 502.4,106.0 504.8,105.8 507.1,105.7 509.4,105.5 511.8,105.3 514.2,105.1 516.5,104.9 518.9,104.7 521.2,104.5 523.5,104.4 525.9,104.2 528.2,104.0 530.6,103.8 533.0,103.7 535.3,103.5 537.7,103.3 540.0,103.1" fill="none" stroke="#e8553a" stroke-width="3"/>
<line x1="70.0" y1="154.5" x2="211.0" y2="154.5" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="117.0" y1="154.5" x2="117.0" y2="250.0" stroke="#2a3bd1" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="211.0" y1="154.5" x2="211.0" y2="250.0" stroke="#e8553a" stroke-width="1" stroke-dasharray="3 3"/>
<text x="121" y="242" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold">Km</text>
<text x="215" y="242" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold">apparent Km</text>
<text x="282" y="82" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">no inhibitor</text>
<text x="352" y="139" font-size="14" text-anchor="start" fill="#e8553a" font-weight="bold">competitive inhibitor</text>
</g></svg>
```

### Naming and classifying enzymes

Six classes (NCERT), by the reaction they catalyse:

1. **Oxidoreductases/dehydrogenases**: oxidation-reduction between two substrates.
2. **Transferases**: transfer a group other than hydrogen.
3. **Hydrolases**: break bonds by adding water (ester, ether, peptide, glycosidic bonds).
4. **Lyases**: remove groups without hydrolysis, leaving double bonds.
5. **Isomerases**: rearrange a molecule into an isomer.
6. **Ligases**: join two compounds (C-O, C-S, C-N, P-O bonds), usually using ATP.

Modern biochemistry added a seventh class, **translocases** (moving ions or molecules across membranes), in 2018. NEET follows NCERT's six.

### Cofactors

Many enzymes need a non-protein partner. The protein part alone is the **apoenzyme**. Cofactors come in three kinds:

- **Prosthetic groups**: organic and **tightly bound** (haem in peroxidase and catalase).
- **Co-enzymes**: organic but bound only during catalysis. Many are made from vitamins: NAD and NADP contain the vitamin niacin.
- **Metal ions**: such as zinc for carboxypeptidase, forming bonds with both the active site and the substrate.

## Worked examples

**Example 1 (easy).** A spherical cell of radius 5 µm grows to radius 10 µm. By what factor does its surface-to-volume ratio change?

For a sphere, $\dfrac{4\pi r^2}{\tfrac43 \pi r^3} = \dfrac{3}{r}$. At $r = 5$ it is 0.6 per µm; at $r = 10$ it is 0.3 per µm. **The ratio halves.** Doubling the radius gives four times the surface but eight times the volume.

**Example 2 (NEET style).** Which of these is not part of the endomembrane system: ER, Golgi, lysosome, peroxisome?

The endomembrane system is the group whose functions are coordinated: ER, Golgi, lysosomes and vacuoles. **Peroxisome** (a microbody) is outside it, as are mitochondria and chloroplasts.

**Example 3 (Svedberg trap).** A eukaryotic cytoplasmic ribosome dissociates. What are the subunits, and why don't they add to 80?

**60S and 40S.** S measures sedimentation rate, which depends on mass and shape; combining two particles does not add their rates.

**Example 4 (kinetics).** An enzyme has $V_{max} = 100$ units and $K_m = 2$ mM. Find the rate at 6 mM substrate, and again when a competitive inhibitor raises the apparent $K_m$ to 6 mM.

Without inhibitor: $v = 100 \times 6/(2+6) = 75$. With it: $v = 100 \times 6/(6+6) = 50$. **75 units, then 50 units.** At very high substrate both approach 100, because a competitive inhibitor does not change $V_{max}$.

**Example 5 (hardest-exam level).** A tissue extract is split by trichloroacetic acid. A student finds a lipid of molecular weight 750 Da in the retentate and concludes that the acid-insoluble fraction is only for molecules above 1,000 Da. What is wrong?

The 1,000 Da cut-off describes the soluble pool. Lipids are small but end up in the insoluble fraction because broken membranes form insoluble vesicles. **The fraction a molecule lands in depends on its form in the cell, not only on its size.**

```python
Vmax, Km, Km_app, S = 100, 2, 6, 6   # Example 4: with and without a competitive inhibitor
print(Vmax*S/(Km+S), Vmax*S/(Km_app+S))   # 75.0 50.0
```

## Shortcuts and traps

- **Ribosome numbers**: 70S = 50S + 30S; 80S = 60S + 40S. Mitochondria and chloroplasts have 70S. Ribosomes have no membrane.
- **9 + 2 versus 9 + 0**: cilia and flagella axonemes are 9 + 2 (doublets); centrioles and basal bodies are 9 + 0 (triplets).
- **Golgi faces**: cis = forming (towards ER, convex), trans = maturing (concave).
- **Lysosome enzymes** are active at acidic pH; lysosomes come from the Golgi.
- **Starch is iodine-positive; cellulose is not.** Chitin has amino sugars.
- **Palmitic acid is 16 C, arachidonic 20 C**, counting the carboxyl carbon.
- **Lecithin** is a phospholipid, not a protein.
- **Most abundant**: protein in animals, collagen; in the biosphere, RuBisCO; compound in a cell, water.
- **Competitive inhibition**: $V_{max}$ same, $K_m$ up; reversed by more substrate. Malonate and succinic dehydrogenase is the standard example.
- **Prosthetic group** (tightly bound, e.g. haem) versus **co-enzyme** (transient, e.g. NAD).
- **No nucleus**: mature mammalian RBCs and sieve tube elements.
- **Mesosome**: NCERT's list of its roles is the exam answer, even though its reality is debated.

## Test yourself

<details><summary>1. Name two organelles of a plant cell that contain their own DNA and 70S ribosomes, and say what this suggests.</summary>

Mitochondria and chloroplasts. Their own circular DNA and bacterial-type ribosomes support the **endosymbiont** idea that both descend from free-living bacteria.
</details>

<details><summary>2. A chromosome has one arm much shorter than the other but not absent. What is it called?</summary>

**Acrocentric** (centromere close to one end). Telocentric would have the centromere at the very end.
</details>

<details><summary>3. Why does adding more substrate overcome a competitive inhibitor but not a non-competitive one?</summary>

A competitive inhibitor fights for the active site, so more substrate wins more of the sites and the rate climbs back to $V_{max}$. A non-competitive inhibitor binds elsewhere and disables a fraction of the enzyme, so $V_{max}$ itself is lowered whatever the substrate level.
</details>

<details><summary>4. Which part of a bacterial cell envelope is the tough, thick glycocalyx, and what is the loose one called?</summary>

The thick, tough glycocalyx is a **capsule**; a loose sheath is a **slime layer**.
</details>

<details><summary>5. An enzyme has Km of 4 mM. At what substrate concentration does it run at three quarters of its maximum rate?</summary>

Set $\dfrac{S}{4 + S} = \dfrac34$: $4S = 12 + 3S$, so $S = $ **12 mM**.
</details>

<details><summary>6. Which cofactor class does haem in catalase belong to, and which does NAD belong to?</summary>

Haem is a **prosthetic group** (tightly bound); NAD is a **co-enzyme** (bound only during catalysis, and made from the vitamin niacin).
</details>

<details><summary>7. Which lipids and which polysaccharide form the main structural parts of a fungal cell and of its membrane?</summary>

The wall is mainly **chitin** (a polysaccharide with amino sugars); the membranes are a **phospholipid bilayer** with proteins, as in every cell.
</details>
