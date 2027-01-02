# What Lesson Video Maker is built on

Included in this folder:

| Part | Licence |
| --- | --- |
| Hanken Grotesk, Literata, JetBrains Mono and Noto Sans Devanagari, cut down to static fonts | SIL Open Font Licence 1.1, in `licences/` |

Downloaded by the start file, from the Python package index:

| Part | Used for | Licence |
| --- | --- | --- |
| skia-python | Drawing | BSD 3-Clause |
| matplotlib | Formulas | Matplotlib licence (BSD style) |
| numpy | Numbers | BSD 3-Clause |
| PyYAML | Reading settings | MIT |
| sherpa-onnx | Running the speech models | Apache 2.0 |
| espeakng-loader, which carries eSpeak NG | How to say unusual words | eSpeak NG is GPL 3.0 or later |
| imageio-ffmpeg, which carries FFmpeg | Reading and writing sound and video | BSD 2-Clause; this FFmpeg build is GPL 3.0 |
| certifi | Safe downloads | MPL 2.0 |

Downloaded the first time each is used, from the sherpa-onnx releases on GitHub:

| Part | Used for | Licence |
| --- | --- | --- |
| Kokoro 82M v1.0 | The synthetic voices | Apache 2.0. Its makers say it was trained only on permissively licensed or non-copyrighted audio |
| Zipformer small, English | Timing pictures to speech | Apache 2.0, from the k2 icefall project |

The program's own code is MIT, which fits with all of these. FFmpeg runs as a separate program. eSpeak NG is loaded as a library when a synthetic voice is used, so anyone who hands out a single package that contains both must follow the GPL for that package. This folder contains neither.
