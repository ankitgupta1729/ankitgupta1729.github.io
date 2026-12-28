---
slug: science-and-technology-upsc
title: Science and technology for UPSC: space, biotech, nuclear, computing and health
subject: Science and technology
unit: History, geography, economy, environment, science
exams: upsc
level: Beginner to UPSC Prelims and Mains
summary: The lasting science behind the headlines (orbits and rockets, gene editing, the three-stage nuclear programme, AI chips and qubits, vaccines and drug resistance), with India's missions and policies dated as of December 2026, so you can answer both the factual Prelims question and the "explain and evaluate" Mains question.
refs:
  - ISRO: Missions | https://www.isro.gov.in/
  - Department of Atomic Energy: PFBR attains first criticality (April 2026) | https://dae.gov.in/prototype-fast-breeder-reactor-at-kalpakkam-tamil-nadu-attains-first-criticality
  - PIB: Two genome-edited rice varieties (May 2025) | https://pib.gov.in/PressReleasePage.aspx?PRID=2126802
  - World Nuclear News: India's SHANTI Bill completes legislative process | https://wnn.world-nuclear.org/articles/indias-shanti-bill-completes-legislative-process
  - NCERT Biology Class 12: Biotechnology chapters | https://ncert.nic.in/textbook.php
sims:
  - orbits | Orbits in 3D
  - dna | DNA in 3D
  - qubit | A qubit in 3D
---

## Why a weather satellite never moves

Look at a satellite dish on a rooftop in your town. It points at one fixed spot in the sky and never turns. Yet the satellite it talks to is racing along at about 3 km every second. How can something so fast look still?

Because it goes round the Earth in exactly the time the Earth takes to spin once. Seen from the ground, it hangs in the sky. That one idea (an orbit's period depends only on its height) answers a surprising number of UPSC questions: why weather and TV satellites are 35,786 km up, why remote-sensing satellites are low, why a space station circles every hour and a half.

This lesson works the same way for every topic. Each headline (a rocket failure, a new rice variety, a reactor going critical, a GPU mission) sits on a small piece of school science. Learn that piece once, and every new headline about it becomes easy. The news facts are dated "as of December 2026"; facts that only one report carried are marked *reported*.

> Read the news for the date and the name; read the science for the marks. Prelims tests both, Mains rewards the second.

## Space: orbits, rockets and India's missions

### Orbits: height decides everything

A satellite is falling all the time; it just moves sideways fast enough to keep missing the ground. The higher the orbit, the weaker the pull of gravity, so the slower it moves and the longer each lap takes (Kepler's third law: the square of the period grows as the cube of the orbit's radius).

```figure Distance from Earth's surface in km, on a scale where each step to the right is ten times farther. Low orbits take about an hour and a half per lap; at 35,786 km a lap takes one sidereal day, so the satellite seems fixed in the sky.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A logarithmic distance scale from Earth showing low Earth orbit at 400 km, sun-synchronous orbit at about 700 km, geostationary orbit at 35,786 km, the Moon at 384,400 km and the L1 point at 1.5 million km"><rect width="560" height="250" fill="#f7f8fe"/><g font-family="sans-serif" fill="#1b2160"><line x1="30" y1="140" x2="545" y2="140" stroke="#64748b" stroke-width="2"/><line x1="40" y1="134" x2="40" y2="146" stroke="#64748b" stroke-width="2"/><text x="40" y="164" font-size="13" text-anchor="middle" fill="#64748b">100</text><line x1="150" y1="134" x2="150" y2="146" stroke="#64748b" stroke-width="2"/><text x="150" y="164" font-size="13" text-anchor="middle" fill="#64748b">1,000</text><line x1="260" y1="134" x2="260" y2="146" stroke="#64748b" stroke-width="2"/><text x="260" y="164" font-size="13" text-anchor="middle" fill="#64748b">10,000</text><line x1="370" y1="134" x2="370" y2="146" stroke="#64748b" stroke-width="2"/><text x="370" y="164" font-size="13" text-anchor="middle" fill="#64748b">100,000</text><line x1="480" y1="134" x2="480" y2="146" stroke="#64748b" stroke-width="2"/><text x="480" y="164" font-size="13" text-anchor="middle" fill="#64748b">1 million</text><text x="30" y="118" font-size="13" fill="#64748b">km</text><circle cx="106" cy="140" r="7" fill="#2a3bd1"/><line x1="106" y1="132" x2="106" y2="80" stroke="#2a3bd1" stroke-width="1.5"/><text x="106" y="56" font-size="14" font-weight="bold" text-anchor="middle" fill="#2a3bd1">Low Earth orbit</text><text x="106" y="73" font-size="13" text-anchor="middle">400 km, 92 min</text><circle cx="133" cy="140" r="7" fill="#15803d"/><line x1="133" y1="172" x2="133" y2="200" stroke="#15803d" stroke-width="1.5"/><text x="133" y="216" font-size="14" font-weight="bold" text-anchor="middle" fill="#15803d">Sun-synchronous</text><text x="133" y="233" font-size="13" text-anchor="middle">~700 km, 99 min</text><circle cx="321" cy="140" r="7" fill="#e8553a"/><line x1="321" y1="132" x2="321" y2="80" stroke="#e8553a" stroke-width="1.5"/><text x="321" y="56" font-size="14" font-weight="bold" text-anchor="middle" fill="#e8553a">Geostationary</text><text x="321" y="73" font-size="13" text-anchor="middle">35,786 km, 23 h 56 min</text><circle cx="434" cy="140" r="7" fill="#7c3aed"/><line x1="434" y1="172" x2="434" y2="200" stroke="#7c3aed" stroke-width="1.5"/><text x="434" y="216" font-size="14" font-weight="bold" text-anchor="middle" fill="#7c3aed">Moon</text><text x="434" y="233" font-size="13" text-anchor="middle">384,400 km</text><circle cx="499" cy="140" r="7" fill="#b7791f"/><line x1="499" y1="132" x2="499" y2="80" stroke="#b7791f" stroke-width="1.5"/><text x="507" y="56" font-size="14" font-weight="bold" text-anchor="end" fill="#b7791f">Sun–Earth L1</text><text x="507" y="73" font-size="13" text-anchor="end">1.5 million km</text><text x="30" y="24" font-size="14" font-weight="bold">Where India's spacecraft sit, and how long one orbit takes</text></g></svg>
```

The periods in the figure come from $T = 2\pi\sqrt{a^3/GM}$, where $a$ is the distance from Earth's centre. They match what missions report: about 92 minutes at 400 km, about 99 minutes at 700 km, and 23 hours 56 minutes (one turn of the Earth relative to the stars) at 35,786 km.

| Orbit | Height | Used for | Indian examples |
|---|---|---|---|
| Low Earth orbit (LEO) | 200 to 2,000 km | crewed flight, space stations, imaging | Gaganyaan, the planned Bharatiya Antariksh Station |
| Sun-synchronous (SSO) | about 500 to 900 km, near-polar | Earth observation in the same daylight every pass | EOS series, NISAR |
| Geostationary (GEO) | 35,786 km over the equator | communication, weather, TV | GSAT, INSAT, CMS-03 |
| Geosynchronous, inclined | 35,786 km, tilted | regional navigation | NavIC (IRNSS and NVS satellites) |
| Lagrange point L1 | 1.5 million km towards the Sun | watching the Sun without interruption | Aditya-L1 |

A **sun-synchronous** orbit is tilted so that it slowly turns once a year, keeping pace with the Sun. The satellite crosses each place at the same local time, so pictures taken months apart have the same lighting and can be compared. At **L1**, the pulls of the Sun and Earth balance so that a spacecraft keeps pace with the Earth around the Sun, always between the two. Aditya-L1 sits in a halo orbit around that point.

### Rockets: what the stages mean

A rocket throws mass backwards to go forwards. Getting to orbit needs about 7.7 km/s sideways, so rockets drop empty tanks on the way up: those are the **stages**.

- **PSLV** (Polar Satellite Launch Vehicle): four stages, alternating solid, liquid, solid, liquid, with optional solid strap-ons. ISRO's workhorse for sun-synchronous orbits.
- **GSLV** (often called Mk II): adds a **cryogenic** upper stage that burns liquid hydrogen with liquid oxygen, kept at very low temperatures. Cryogenic fuel gives more push per kilogram, which is what a heavy satellite needs for a high orbit.
- **LVM3** (once GSLV Mk III): two large solid boosters, a liquid core stage and a cryogenic upper stage; India's heaviest rocket, used for Chandrayaan-3 and, in a human-rated version, Gaganyaan.
- **SSLV**: a small, quick-to-assemble rocket for small satellites.
- **Semi-cryogenic** engines (liquid oxygen with refined kerosene) are being developed for future heavier rockets.

India also opened launches to private firms. **IN-SPACe** (set up in 2020) authorises non-government space activity, and the Indian Space Policy 2023 set out the roles. On 18 July 2026, Skyroot Aerospace's **Vikram-1** reached orbit from Sriharikota, the first Indian orbital launch by a private company.

### India's missions, with status

```figure Recent Indian space milestones and the next targets. Green is success, gold is partial, coral is failure; hollow circles are official targets, which have slipped often.
<svg viewBox="0 0 560 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of Indian space missions from August 2023 to planned missions in 2028, coloured by outcome"><rect width="560" height="520" fill="#f7f8fe"/><g font-family="sans-serif" fill="#1b2160" font-size="13"><line x1="122" y1="40" x2="122" y2="460" stroke="#64748b" stroke-width="2"/><text x="20" y="26" font-size="14" font-weight="bold">Indian space milestones, as of December 2026</text><text x="108" y="63" text-anchor="end">Aug 2023</text><circle cx="122" cy="58" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="63">Chandrayaan-3 lands near the lunar south pole</text><text x="108" y="93" text-anchor="end">Jan 2024</text><circle cx="122" cy="88" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="93">Aditya-L1 reaches its halo orbit around L1</text><text x="108" y="123" text-anchor="end">Jan 2025</text><circle cx="122" cy="118" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="123">SpaDeX: India's first docking in orbit</text><text x="108" y="153" text-anchor="end">Jan 2025</text><circle cx="122" cy="148" r="7" fill="#b7791f" stroke="#b7791f" stroke-width="2"/><text x="138" y="153">NVS-02 launched; orbit not raised (valve fault)</text><text x="108" y="183" text-anchor="end">May 2025</text><circle cx="122" cy="178" r="7" fill="#e8553a" stroke="#e8553a" stroke-width="2"/><text x="138" y="183">PSLV-C61 fails (third stage); EOS-09 lost</text><text x="108" y="213" text-anchor="end">Jun–Jul 2025</text><circle cx="122" cy="208" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="213">Shubhanshu Shukla on the ISS (Axiom-4)</text><text x="108" y="243" text-anchor="end">Jul 2025</text><circle cx="122" cy="238" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="243">NISAR, the NASA–ISRO radar satellite, launched</text><text x="108" y="273" text-anchor="end">Nov–Dec 2025</text><circle cx="122" cy="268" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="273">LVM3 launches CMS-03, then BlueBird 6</text><text x="108" y="303" text-anchor="end">Jan 2026</text><circle cx="122" cy="298" r="7" fill="#e8553a" stroke="#e8553a" stroke-width="2"/><text x="138" y="303">PSLV-C62 fails (third stage); EOS-N1 lost</text><text x="108" y="333" text-anchor="end">Jul 2026</text><circle cx="122" cy="328" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="333">Skyroot's Vikram-1: first private orbital launch</text><text x="108" y="363" text-anchor="end">Sep–Oct 2026</text><circle cx="122" cy="358" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="138" y="363">GSLV-F17 (EOS-05), GSLV-F18 (NVS-03)</text><text x="108" y="393" text-anchor="end">Q1 2027</text><circle cx="122" cy="388" r="7" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/><text x="138" y="393">Gaganyaan G1, uncrewed (target)</text><text x="108" y="423" text-anchor="end">2027</text><circle cx="122" cy="418" r="7" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/><text x="138" y="423">Chandrayaan-4 sample return (target)</text><text x="108" y="453" text-anchor="end">2028</text><circle cx="122" cy="448" r="7" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/><text x="138" y="453">BAS-1 station module; H1 crewed flight (targets)</text><circle cx="40" cy="486" r="7" fill="#15803d" stroke="#15803d" stroke-width="2"/><text x="54" y="491">success</text><circle cx="170" cy="486" r="7" fill="#b7791f" stroke="#b7791f" stroke-width="2"/><text x="184" y="491">partial</text><circle cx="300" cy="486" r="7" fill="#e8553a" stroke="#e8553a" stroke-width="2"/><text x="314" y="491">failure</text><circle cx="430" cy="486" r="7" fill="#ffffff" stroke="#64748b" stroke-width="2"/><text x="444" y="491">planned</text></g></svg>
```

What to know about each, as of December 2026:

- **Chandrayaan-3** landed near the Moon's south pole on 23 August 2023, the first landing that close to the pole; the date is now National Space Day.
- **Aditya-L1**, India's first solar observatory, was launched on 2 September 2023 and entered its halo orbit around L1 on 6 January 2024.
- **SpaDeX** (launched 30 December 2024) docked two small satellites on 16 January 2025, making India the fourth country to dock in space. Docking is needed for Chandrayaan-4 and the space station. Its two satellites re-entered the atmosphere in October 2026 (*reported*).
- **NVS-02** (29 January 2025, the 100th launch from Sriharikota) reached transfer orbit but could not climb to its working orbit because a valve did not open. NVS satellites are the new generation of **NavIC**, India's regional navigation system. **NVS-03** was launched on GSLV-F18 on 30 October 2026 and reached its orbit.
- **PSLV failures.** PSLV-C61 (18 May 2025, carrying EOS-09) and PSLV-C62 (12 January 2026, carrying EOS-N1 and 15 other payloads) both failed because of problems in the third stage. The government told Parliament the two failures were unrelated and set up committees for each. As of December 2026, PSLV has not flown again.
- **Axiom-4.** Group Captain Shubhanshu Shukla flew to the International Space Station from 25 June to 15 July 2025, the first Indian aboard the ISS and the second Indian in space after Rakesh Sharma (1984).
- **NISAR**, the NASA–ISRO Synthetic Aperture Radar satellite, was launched on GSLV-F16 on 30 July 2025. It carries L-band (NASA) and S-band (ISRO) radars, which see through cloud and work at night, to track ground movement, ice, forests, crops and soil moisture. It completed a year in orbit in 2026 and is collecting data.
- **Gaganyaan**, India's human spaceflight programme. Three uncrewed flights (G1, G2, G3) come first, with the humanoid robot Vyommitra. In a December 2026 written reply to the Lok Sabha, the government said G1 is targeted for the first quarter of 2027 and the first crewed flight (H1) for 2028. These dates have slipped several times since 2020.
- **Chandrayaan-4** is a sample-return mission: two LVM3 launches, several modules, docking in lunar orbit and about 3 kg of soil brought back. The government told Parliament in December 2025 that it is planned for 2027. **Chandrayaan-5 / LUPEX** is a joint mission with Japan: ISRO builds the lander, JAXA the rover.
- **Bharatiya Antariksh Station (BAS)**: the Cabinet approved the first module, BAS-1, in September 2024, targeted for 2028; the full five-module station is targeted for 2035, and an Indian landing on the Moon for 2040.

## Biotechnology: reading and editing DNA

The [biotechnology lesson](/lessons/biotechnology) covers the lab methods in detail. Here are the ideas that keep appearing in the news.

### From GM crops to genome editing

A **genetically modified (GM)** organism carries a gene from another species. Bt cotton, approved in India in 2002, carries a gene from the soil bacterium *Bacillus thuringiensis* that makes a protein toxic to bollworms. It is still the only GM crop approved for commercial cultivation in India. GM mustard (DMH-11) received approval for environmental release in 2022; in July 2024 the Supreme Court gave a split verdict on it and asked the government to frame a national policy on GM crops.

**Genome editing** is different: it changes the organism's own DNA at a chosen spot, often without adding any foreign gene. The best-known tool, **CRISPR-Cas9**, is a bacterial defence system turned into a programmable pair of scissors: a short guide RNA leads the Cas9 protein to a matching DNA sequence, which it cuts. The cell repairs the cut, and the repair can switch off or change a gene. Emmanuelle Charpentier and Jennifer Doudna received the 2020 Chemistry Nobel for it.

| Type | What is done | Foreign DNA in the final plant? | Treated in India as |
|---|---|---|---|
| SDN-1 | cut, and let the cell repair it (small random change) | No | exempt from GM rules (since 2022) |
| SDN-2 | cut, with a short template to copy a planned small change | No | exempt from GM rules (since 2022) |
| SDN-3 | cut, and insert a whole new gene | Yes | regulated like GM |

On 4 May 2025, ICAR released the world's first two genome-edited rice varieties: **DRR Dhan 100 (Kamala)**, from Samba Mahsuri, which matures about 20 days earlier with more grains per panicle, and **Pusa DST Rice 1**, from MTU 1010, which yields better in saline and alkaline soils. Supporters point to higher yields and less water; critics question the exemption of edited crops from biosafety review. Both views appear in Mains questions; present them neutrally.

### Medicine and policy

- **Gene therapy** corrects a disease by giving cells a working gene. **CAR-T therapy** re-engineers a patient's own T cells to attack cancer; India approved its first home-grown CAR-T therapy, NexCAR19 (developed with IIT Bombay), in 2023.
- **Genome India Project**: in January 2025 the government released genome data from about 10,000 Indians, a reference for studying diseases common in Indian populations.
- **BioE3 policy** (Biotechnology for Economy, Environment and Employment, approved August 2024) promotes biomanufacturing: making chemicals, materials and medicines with engineered microbes.
- **Optogenetics** won the 2026 Nobel Prize in Physiology or Medicine (Karl Deisseroth, Peter Hegemann and Georg Nagel), for light-gated ion channels. Algae have proteins that open a channel in the cell membrane when light hits them; put that gene into a nerve cell, and a flash of light makes the neuron fire. It lets scientists switch specific brain circuits on and off.

## Nuclear energy: India's three-stage plan

### Fission in one paragraph

A heavy nucleus such as uranium-235 absorbs a slow neutron and splits into two lighter nuclei, releasing about 200 MeV of energy and two or three fresh neutrons. If on average exactly one of those neutrons causes another fission, the reaction is steady: that is **criticality**. A reactor needs fuel, a **moderator** to slow neutrons (water, heavy water or graphite), **control rods** that absorb neutrons, and a **coolant** to carry heat away. Fission of 1 kg of U-235 releases about $8.2 \times 10^{13}$ J, roughly 3.4 million times the heat from burning 1 kg of coal (taking coal at 24 MJ/kg).

### Why India chose three stages

Natural uranium is 99.3% U-238 and only 0.7% U-235, and India has little uranium but large reserves of **thorium**. Thorium-232 does not split easily, but it can absorb a neutron and turn into uranium-233, which does. Homi Bhabha's plan (1950s) uses each stage to make fuel for the next.

```figure India's three-stage programme: each stage produces the fuel the next stage needs, ending with thorium. Stage 2 began when the Prototype Fast Breeder Reactor first went critical in April 2026.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three boxes linked by arrows: stage one pressurised heavy water reactors make plutonium, stage two fast breeder reactors breed plutonium and uranium-233 from a thorium blanket, stage three thorium reactors run on uranium-233">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker></defs>
<g font-family="sans-serif" fill="#1b2160" text-anchor="middle">
<rect x="15" y="50" width="160" height="150" rx="10" fill="#ffffff" stroke="#2a3bd1" stroke-width="2.5"/>
<rect x="200" y="50" width="160" height="150" rx="10" fill="#ffffff" stroke="#e8553a" stroke-width="2.5"/>
<rect x="385" y="50" width="160" height="150" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="2.5"/>
<text x="95" y="38" font-size="14" font-weight="bold" fill="#2a3bd1">Stage 1</text>
<text x="280" y="38" font-size="14" font-weight="bold" fill="#e8553a">Stage 2</text>
<text x="465" y="38" font-size="14" font-weight="bold" fill="#15803d">Stage 3</text>
<text x="95" y="76" font-size="14" font-weight="bold">Heavy water</text><text x="95" y="93" font-size="14" font-weight="bold">reactors (PHWR)</text>
<text x="95" y="120" font-size="13">fuel: natural uranium</text><text x="95" y="138" font-size="13">moderator: heavy water</text><text x="95" y="164" font-size="13">gives power and</text><text x="95" y="181" font-size="13">plutonium-239</text>
<text x="280" y="76" font-size="14" font-weight="bold">Fast breeder</text><text x="280" y="93" font-size="14" font-weight="bold">reactors (FBR)</text>
<text x="280" y="120" font-size="13">fuel: Pu + U oxide</text><text x="280" y="138" font-size="13">coolant: liquid sodium</text><text x="280" y="164" font-size="13">breeds more Pu;</text><text x="280" y="181" font-size="13">thorium → U-233</text>
<text x="465" y="76" font-size="14" font-weight="bold">Thorium-based</text><text x="465" y="93" font-size="14" font-weight="bold">reactors</text>
<text x="465" y="120" font-size="13">fuel: thorium with</text><text x="465" y="138" font-size="13">uranium-233</text><text x="465" y="164" font-size="13">uses India's large</text><text x="465" y="181" font-size="13">thorium reserves</text>
<line x1="175" y1="125" x2="198" y2="125" stroke="#64748b" stroke-width="2.5" marker-end="url(#arr)"/>
<line x1="360" y1="125" x2="383" y2="125" stroke="#64748b" stroke-width="2.5" marker-end="url(#arr)"/>
<text x="95" y="228" font-size="13">operating: most of</text><text x="95" y="245" font-size="13">India's reactors</text>
<text x="280" y="228" font-size="13">PFBR, Kalpakkam, 500 MWe:</text><text x="280" y="245" font-size="13">first criticality 6 Apr 2026</text>
<text x="465" y="228" font-size="13">design stage</text><text x="465" y="245" font-size="13">(e.g. AHWR design)</text>
<text x="280" y="285" font-size="13" fill="#64748b">"Breeder": makes more fissile fuel than it burns, by converting U-238 or thorium</text>
</g></svg>
```

**Why a fast reactor uses sodium.** A breeder needs *fast* neutrons, so it can't have a moderator like water that slows them. Liquid sodium carries heat well without slowing neutrons much. The catch: sodium burns in air and reacts violently with water, which is one reason fast reactors are hard to build.

### The news, dated

- The **Prototype Fast Breeder Reactor** (500 MWe) at Kalpakkam, Tamil Nadu, designed by IGCAR and built by BHAVINI, reached first criticality on 6 April 2026. Criticality is the start of a controlled chain reaction; power generation and full-power operation come in later steps.
- The **SHANTI Act** (Sustainable Harnessing and Advancement of Nuclear Energy for Transforming India) passed Parliament on 17 and 18 December 2025 and received the President's assent on 20 December 2025. It replaces the Atomic Energy Act, 1962 and the Civil Liability for Nuclear Damage Act, 2010, allows private companies into nuclear power generation and parts of the fuel cycle (sensitive activities stay with the government), gives the Atomic Energy Regulatory Board a statutory basis, and sets a graded liability system. Supporters stress investment and capacity; critics raise safety and liability concerns.
- **Capacity and targets.** The World Nuclear Association counted 24 operable reactors of about 7,943 MW in December 2025, with six more under construction. The government's target is 100 GW by 2047, including **small modular reactors** (SMRs): factory-built reactors of up to about 300 MWe that can be added in units.
- **Fusion** (joining light nuclei, as in the Sun) is still experimental. India is a member of **ITER**, the international fusion reactor being built in France.

## Computing: AI, chips and qubits

### What "AI" means in a question paper

**Artificial intelligence** is the broad aim of machines doing tasks that need intelligence. **Machine learning** is the main method today: instead of writing rules, you show a program many examples and it adjusts millions of numbers (parameters) until its outputs fit. **Deep learning** uses many-layered neural networks. **Large language models** (LLMs) are deep networks trained on huge amounts of text to predict the next word; chatbots are built on them. **Training** a model needs enormous computation, done on **GPUs** (chips that do many simple calculations at once); **inference** is using the trained model.

Policy hooks, as of December 2026:

- The **IndiaAI Mission** (approved March 2024, outlay about Rs 10,372 crore) funds shared computing, Indian foundation models, datasets and skills. In February 2026 the government said more than 38,000 GPUs were available to researchers and start-ups at subsidised rates, with 20,000 more announced.
- India hosted the **AI Impact Summit** at Bharat Mandapam, New Delhi, in February 2026, which ended with the **New Delhi Declaration on AI Impact**. It followed the earlier summits at Bletchley Park (2023), Seoul (2024) and Paris (2025).
- The **Digital Personal Data Protection Act, 2023** governs how personal data is collected and used, including for training AI systems.

### Semiconductors: fab versus packaging

A chip is made in two broad steps. A **fab** (fabrication plant) prints billions of transistors onto silicon wafers; the **node** (such as 28 nm or 90 nm) roughly describes how small its features are, and smaller is harder. An **ATMP/OSAT** unit then cuts, assembles, tests and packages the chips. Fabs are far costlier and harder.

- The **India Semiconductor Mission** (2021) subsidises both. On 28 February 2026, Micron's ATMP plant at Sanand, Gujarat, began commercial production of memory chips (DRAM and NAND). It packages and tests; it is not a fab.
- India's first commercial fab, by Tata Electronics with Taiwan's PSMC at Dholera, Gujarat, was approved in 2024 and is still being built; it is *reported* to start at a 90 nm node.

### Quantum computing

An ordinary bit is 0 or 1. A **qubit** can be in a **superposition** of both, and qubits can be **entangled** so that their states are linked. For some problems (simulating molecules, factoring large numbers) quantum algorithms could be vastly faster, which is why quantum computers threaten today's public-key encryption and why "post-quantum" encryption is being adopted. Today's machines are small and error-prone.

- The **National Quantum Mission** (approved April 2023, Rs 6,003.65 crore over 2023–24 to 2030–31) aims for quantum computers of 50 to 1,000 qubits, quantum communication and sensors.
- The **2025 Physics Nobel** (John Clarke, Michel Devoret, John Martinis) was for showing quantum tunnelling and energy levels in an electric circuit big enough to hold in your hand: the effect behind superconducting qubits.

## Health: vaccines, microbes and disease

### How vaccines work

A vaccine shows the immune system a harmless version or part of a germ, so that **memory cells** are ready if the real germ comes. The types differ in what is shown:

| Type | What is injected | Examples |
|---|---|---|
| Live attenuated | a weakened living germ | oral polio, measles |
| Inactivated | a killed germ | Covaxin, injectable polio |
| Subunit or recombinant | one purified protein | hepatitis B, HPV |
| Viral vector | a harmless virus carrying a gene of the germ | Covishield |
| mRNA | instructions for the cell to make a germ protein | Gemcovac (India's first, 2022) |
| Toxoid | an inactivated toxin | tetanus, diphtheria |

Katalin Karikó and Drew Weissman won the 2023 Medicine Nobel for the chemical change that lets mRNA vaccines work without setting off harmful inflammation. The **2025 Medicine Nobel** (Mary Brunkow, Fred Ramsdell, Shimon Sakaguchi) explained **peripheral immune tolerance**: regulatory T cells that stop the immune system attacking the body's own tissues.

### Drug resistance and TB

**Antimicrobial resistance (AMR)** is natural selection at work: each course of antibiotics kills the sensitive bacteria and leaves any resistant ones to multiply. Overuse in people and animals, and incomplete courses, speed it up. That is why "One Health" (human, animal and environmental health together) appears in policy.

**Tuberculosis** is caused by the bacterium *Mycobacterium tuberculosis*. The WHO's Global TB Report 2025 put India's incidence at 187 per lakh people in 2024, down 21% from 237 per lakh in 2015, against a 12% fall worldwide; deaths fell from 28 to 21 per lakh over the same years. India still has the largest number of cases of any country. The national aim of ending TB, set for 2025, was not met; the global Sustainable Development Goal target is 2030.

Other dated items: the WHO validated India as having eliminated **trachoma** as a public health problem in October 2024, and the World Health Assembly adopted the **WHO Pandemic Agreement** in May 2025.

## Worked examples in the UPSC style

**Example 1 (statement-based, easy).** Consider: (1) A geostationary satellite orbits above the poles. (2) Its period equals one rotation of the Earth. Which is correct?

Geostationary orbits must lie over the **equator**; only then does the satellite turn with the ground. Statement 1 is wrong, statement 2 is right. **Answer: 2 only.** (Polar and sun-synchronous orbits are the low ones.)

**Example 2 (why, not what).** Why does a heavy communication satellite need a cryogenic upper stage while an Earth-imaging satellite does not?

A geostationary satellite must be pushed to a transfer orbit reaching 35,786 km, which needs much more energy per kilogram than a 500 to 900 km sun-synchronous orbit. Liquid hydrogen and oxygen give the most push per kilogram of propellant, so the high orbit uses a **cryogenic stage** (GSLV, LVM3); the low one can use PSLV's solid and storable liquid stages.

**Example 3 (biotech, medium).** "Genome-edited crops are GM crops." Evaluate.

Not necessarily. GM crops carry foreign genes (SDN-3 type changes or classic transgenics such as Bt cotton). SDN-1 and SDN-2 edits change the plant's own genes without leaving foreign DNA, and India exempted them from GM rules in 2022. So the two rice varieties released in May 2025 are **genome-edited but not GM** under Indian rules. A good Mains answer adds the debate: faster breeding and climate tolerance on one side, biosafety review and seed-control concerns on the other.

**Example 4 (nuclear, harder).** Why is PFBR called the key to India's thorium future, if it runs on plutonium and uranium?

Thorium can't sustain a chain reaction alone; it must first be turned into uranium-233 by absorbing neutrons. A fast breeder makes surplus neutrons, which can **breed** plutonium from U-238 and U-233 from a thorium blanket. Large-scale stage 3 needs a stock of U-233 (or plutonium), and stage 2 is how India builds that stock. So **stage 2 is the bridge** from uranium to thorium.

**Example 5 (Mains, 150 words).** "Two PSLV failures in eight months: assess the implications."

Structure: (a) facts, dated (May 2025 and January 2026, third-stage problems, payloads lost, failures declared unrelated); (b) significance (PSLV's long record of success, its role for Earth observation and commercial launches, strategic satellites lost); (c) responses (failure analysis committees, a grounded fleet, other launchers such as GSLV and LVM3 still flying in 2026, the growth of private rockets); (d) a balanced close: failures are part of rocketry, and quality checks and redundancy matter as launch rates rise. Keep it descriptive; don't blame individuals.

## Shortcuts and traps

- **Geostationary vs geosynchronous.** Both have a 23 h 56 min period. Geostationary is the special case over the equator with a circular orbit; NavIC also uses inclined geosynchronous orbits, which trace a figure-of-eight in the sky.
- **L1 is not in Earth orbit.** Aditya-L1 orbits the Sun along with the Earth, 1.5 million km away, about four times the Moon's distance.
- **Cryogenic means very cold fuel**, liquid hydrogen and liquid oxygen. Semi-cryogenic replaces hydrogen with kerosene; only the oxygen is cryogenic.
- **Target dates are not dates.** Write "targeted for", with the year the target was given. Gaganyaan's first uncrewed flight has slipped from 2020 to 2027.
- **First criticality is not commercial power.** PFBR's April 2026 milestone started the chain reaction; supplying power to the grid comes later.
- **Heavy water** is water with deuterium (D₂O). It is a moderator, not a fuel.
- **Genome-edited is not automatically GM** in Indian rules (SDN-1 and SDN-2 are exempt).
- **ATMP is not a fab.** Micron at Sanand packages and tests chips; it doesn't print transistors.
- **Antibiotics don't work on viruses**, and resistance develops in bacteria, not in people.
- **Mains tone.** Describe a policy's aims, supporters' and critics' arguments, and the evidence. Don't judge parties or people.

## Test yourself

<details><summary>1. Why do remote-sensing satellites use sun-synchronous orbits?</summary>

The orbit slowly turns at the same rate as the Earth goes round the Sun, so the satellite passes over each place at the **same local solar time** on every pass. Images taken on different dates have similar lighting and shadows, so changes (crops, floods, forests) can be compared fairly.
</details>

<details><summary>2. Which Indian mission sits near the Sun-Earth L1 point, and why put a solar observatory there?</summary>

**Aditya-L1** (launched September 2023, in a halo orbit around L1 since January 2024). From L1 the Sun is never blocked by the Earth or the Moon, so it can be watched continuously, and solar wind reaches it before it reaches Earth.
</details>

<details><summary>3. Name the three stages of India's nuclear programme and the fuel each uses.</summary>

Stage 1: **pressurised heavy water reactors** using natural uranium (they produce plutonium). Stage 2: **fast breeder reactors** using plutonium-uranium oxide, breeding more plutonium and, from a thorium blanket, uranium-233; PFBR at Kalpakkam reached first criticality on 6 April 2026. Stage 3: **thorium-based reactors** running on thorium with uranium-233.
</details>

<details><summary>4. How does CRISPR-Cas9 find the right place in a genome?</summary>

A short **guide RNA**, designed to match the target DNA sequence, binds to the Cas9 protein and leads it there by base pairing; Cas9 then cuts both DNA strands. The cell's repair of the cut produces the edit (SDN-1), or copies a supplied template (SDN-2).
</details>

<details><summary>5. What changed in India's nuclear law in December 2025?</summary>

The **SHANTI Act, 2025** (assent 20 December 2025) replaced the Atomic Energy Act, 1962 and the Civil Liability for Nuclear Damage Act, 2010. It allows private companies to build and run nuclear plants and take part in parts of the fuel cycle, keeps sensitive activities with the government, puts the Atomic Energy Regulatory Board on a statutory footing and introduces graded liability.
</details>

<details><summary>6. An mRNA vaccine and a viral vector vaccine both deliver genetic instructions. What is the difference?</summary>

An **mRNA vaccine** delivers the RNA message directly, wrapped in fat droplets; the cell reads it and makes the germ's protein. A **viral vector vaccine** puts the gene inside a harmless, modified virus that carries it into the cell. In both cases the cell makes the protein and the immune system learns to recognise it; neither changes the person's DNA.
</details>

<details><summary>7. As of December 2026, has India flown an uncrewed Gaganyaan mission?</summary>

**No.** The first uncrewed flight, G1 (with the humanoid Vyommitra), was targeted in a December 2026 reply to Parliament for the first quarter of 2027, with the first crewed flight, H1, targeted for 2028. Shubhanshu Shukla's 2025 flight to the ISS was on a commercial Axiom mission, not Gaganyaan.
</details>
