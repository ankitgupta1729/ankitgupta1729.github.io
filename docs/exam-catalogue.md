# Official past-paper catalogue, 2021–2026 (checked 1 Jan 2027)

Data: `catalogue.json` in this folder, with one row per paper code and per year: `paper`, `key`, `published` (true / false / "unknown"). Only URLs seen on an official page or in an official search result are given. `published:false` means the body's own page leaves that year or paper out, or the body says it doesn't publish. Pages read with WebFetch only; no sign-ins, no bot checks, no cached copies.

## Per exam

- **ISI (isi-cmi)**: 37 codes. Every programme page under admission.isical.ac.in/Programs/ was read: UGA/UGB, PMA/PMB, PSA/PSB, PCA/PCB (M.Tech CS and CrS share the same papers), PEA/PEB (MSQE), MMA (common objective test for QROR, QMS, JRF QROR and JRF Physics), PQB, QMB, PLA/PLB, JRF CSA/CSB ("Model Questions" each year), MTA/MTB, STA/STB, QEA/QEB, QRB, PHB, AEA/AEB, HGA/HGB, LIA/LIB, GEA/GEB, and the diplomas DST, DRA, DGA/DGB. **2025 is missing for most programmes.** Only these have 2025: PCA, PCB, JRF CS, JRF Stat, JRF Agri and JRF HG. The only public key is the 2026 MCQ final key, which covers the 13 objective codes. B.Sc. Data Science (BSDS) has no test paper posted.
- **CMI (cmi)**: 5. B.Sc./BS Maths 2021–2025 (2022 has two papers, 22 and 23 May). M.Sc./Ph.D. CS, M.Sc./Ph.D. Maths and M.Sc. Data Science run 2021–2026, all with CMI's own solutions. The 2026 BS paper isn't on the syllabus page; only an official "draft solutions" PDF turned up. Ph.D. Physics stops at 2016.
- **GATE (gate)**: all papers, from gate2027.iitm.ac.in/download, every one with an official final key. 2024–2026 have 38 each (30 subjects: CE, CS, GG split in two; XH in six). 2023 has 31, 2022 has 29 and 2021 has 27. DA started in 2024; GE and NM aren't listed for 2021. 2021 CS is a single file, cs_2021.pdf, with a merged key.
- **IIT JAM (iit-jam)**: all 7 papers (BT, CY, EN, GG, MA, MS, PH), 2021–2026, from jam2026.iitb.ac.in. Keys: 2026 (IITB) and 2025 (IITD) for all 7; 2024 for MA, MS and PH (jam.iitkgp.ac.in/docs). Earlier keys weren't found on any current official page.
- **TIFR GS (tifr)**: 10 subject rows. TIFR's page refuses WebFetch (robots), so the file names come from the repo's own list. New since 2024: Maths (CAM) 2025–26, Physics I-Ph.D. 2024–26, LIDS 2024. Also Wildlife Biology and Science Education.
- **JEST (jest)**: JEST's FAQ says its papers "are not made available officially". Physics: only the 2024 final key (IIST) and the 2026 updated key exist, and each reproduces the paper. TCS: only the 2021 paper, posted as JEST's sample, and no key at all.
- **NBHM / IMSc (imsc)**: NBHM says every paper since 2005 is in its repository, with keys. The repository didn't load (client error), so no file URLs are confirmed. IMSc physics and TCS admissions go through JEST.
- **UPSC (upsc)**: GS I and CSAT papers are published every year; keys come only after the cycle ends. upsc.gov.in didn't load here. The only confirmed URL is 2025 GS I, from the repo.
- **JEE (iit-jee)**: Advanced Paper 1 and 2 for 2021–2026 on jeeadv.ac.in/past_qps (2026 Paper 2 under /documents/). The 2026 P1 file and the 2024 files are final-key versions. AAT papers for 2024 and 2025 are there too. JEE Main papers are behind NTA's candidate sign-in; only keys by question ID are public.
- **NEET (neet)**: NTA publishes only the final key; there's no official public paper.
- **IISER IAT / NEST (iiser-nest)**: IAT has no official archive; keys are posted only for a short time. NEST "qnsans" files (questions with answers marked) exist for 2022 (2 sessions), 2024 (2 sessions), 2025 and 2026, plus 2023 shift two. Not found: 2023 shift one and 2021.
- **CAT**: no public official paper (slots 1–3). **IIIT-H PGEE**: no public papers (as the repo already says).

## Gaps versus pyq-plan.ts (computer science and maths first)

1. **ISI M.Tech CS (PCA/PCB) is missing from the plan**: 9 official papers, PCA 2023–26 and PCB 2021, 2022, 2024–26. ISI JRF CS CSA/CSB model questions (2022–26) and JRF Maths MTA/MTB (2021–24, 2026) are missing too.
2. **ISI 2025 isn't published** for UGA/UGB, PMA/PMB or PSA/PSB, so the site's 2025 UGA/UGB come from an unofficial copy. M.Math 2021 isn't published either. M.Math PMA/PMB and M.Stat PSA/PSB are solved as one planned paper each, though each is two papers.
3. **CMI M.Sc. Data Science 2021–26 is missing from the plan** (6 papers with official solutions). CMI BS 2022's second paper (23 May) isn't planned. CMI BS 2026 has no official paper.
4. **JEST TCS 2024–26 and Physics 2021–23 and 2025 have no official source.** The plan counts them, but JEST doesn't publish its papers.
5. GATE: CS is fully covered. The plan has no GATE row for 21 other codes (e.g. IN, PI, AE, BT, XE, XL, XH), and PH, CY, EC, EE, ME and CE are planned only for 2024–26.
6. TIFR: Maths (CAM) 2025–26, Physics I-Ph.D. 2024–26 and LIDS 2024 aren't planned.
7. JAM: CY, BT, EN and GG for 2021–23 are published but not planned.
8. ISI MSQE (PEA/PEB), the MMA common test and the other ISI programmes aren't planned. NEST 2022 and 2023 are published but not planned.

## Couldn't confirm

- TIFR page (robots block): file names come from the repo list of Dec 2026.
- NBHM repository (client error): no URLs, and 2026 is unknown.
- upsc.gov.in (client error): URLs and which years have keys.
- JAM keys before 2024 (and 2024 keys for BT, CY, EN and GG).
- JEE Advanced: whether the 2021–2023 and 2025 archive files include the keys.
- Whether ISI's 2023 PCA file is the full paper or "Sample Questions".
- NEST 2021 and 2023 shift one; the current URLs for IAT keys.
- ISI answer keys before 2026.
