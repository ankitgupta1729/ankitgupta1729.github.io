# Lesson Video Maker

Turns a lesson or a script into a finished explainer video, in your own voice, on your own computer. It is free, needs no account, and works without a graphics card.

You write what to say. You record it scene by scene in your browser. The program cuts out the coughs, long waits and repeated sentences, draws the animated pictures, brings each one in on the right word, adds captions and saves an MP4.

## Start it

You need about 2 GB of free space and an internet connection for the first run.

### Windows

1. Install Python from <https://www.python.org/downloads/>. Any version from 3.10 to 3.14 works. In the installer, tick **Add python.exe to PATH**.
2. Right-click the zip, choose **Extract All**, and open the new folder.
3. Double-click **start.bat**. If Windows says it protected your PC, choose **More info**, then **Run anyway**. It says this about any small program it has not seen before.

### Mac

1. Install Python from <https://www.python.org/downloads/>.
2. Double-click the zip to open it.
3. Open **Terminal**, type `bash` and a space, drag the file **start.sh** into the window, and press Enter. (Double-clicking **start.command** works too, if your Mac lets you open it.)

### Linux

1. Open a terminal in the folder.
2. Run `bash start.sh`. On Ubuntu or Debian, if it asks for something, run `sudo apt install python3-venv libegl1 libgl1`.

The first start takes a few minutes, because it downloads the parts it needs into the folder itself. After that it opens in seconds, as a page in your browser. Keep the black window open while you use it, and close it to quit.

To remove everything, delete the folder, and the folder `.lesson-video-maker` in your home folder, which holds the speech models. Your videos are in **Lesson videos** in your home folder.

## Make your first video

1. **Script.** Press **The 99% test** to open a finished example, or give the address of a Polymath lesson to get a first draft. Pictures of each scene appear beside the words as you type.
2. **Your voice.** Press **Record**, wait a moment, and read the words on the screen. If you stumble, stay quiet for a second and say the whole sentence again. Only the last good take is kept.
3. **Make the video.** Choose the shape and press **Make the video**. You get the MP4, a captions file, and text to paste under the video on YouTube, with chapters.

The first time you use your own voice it downloads a 107 MB listening model, and the first time you use a synthetic voice it downloads a 334 MB voice. Both then work offline, and your recordings never leave your computer.

## What makes people enjoy it

- **Use your own voice.** It is the main reason a video feels made by a person. An ordinary phone headset in a quiet room is enough. Keep the microphone a hand's width away, and smile while you read.
- **Record on your phone if you like.** Read the whole script in one go, send the file to your computer, and add it under **Use sound files instead**. Listen to the end first, because some recorders stop early.
- **Rewrite the draft.** A draft from a lesson is written to be read. Say each sentence aloud and change whatever you would not say to a friend.
- **Start with a puzzle**, not with a definition. Say what it means before you name it.
- **One idea to a scene**, and 15 to 40 seconds for each.
- **Bring things in one at a time.** Put the mark just before the word it belongs to.
- **Two to five minutes** is plenty for one idea.

## How a script works

A script is plain text. Settings come first, then the scenes.

````
---
title: Why the sky is blue
voice: me
theme: paper
---

# The question
Look up on a clear day. {1} Sunlight is white, {2} so why is the sky blue?

```show
type: points
items:
  - "Sunlight is **white**"
  - "The sky is **blue**"
```
````

- `# Name` starts a scene. The name becomes a chapter.
- `{1}`, `{2}` in the words bring in steps 1, 2 of the picture at that moment. Leave them all out and the steps are spread evenly.
- `{pause}` waits a little, and `{pause 1.5}` waits a second and a half.
- In the pictures, `**words**` are coloured, and `$x^2$` is a formula.
- Text with a colon, a `#` or a `$` needs quotes around it.

### Settings

| Setting | What it does |
| --- | --- |
| `title`, `subtitle`, `author` | The title names the file and the end card |
| `site` | A small name in the corner, such as Polymath |
| `voice` | `me` for your recording, or a synthetic voice: heart, bella, nicole, michael, fenrir, puck, emma, isabella, george, fable |
| `theme` | `paper` (light) or `night` (dark) |
| `size` | `1080p`, `720p`, `4k`, `tall` for Shorts, or `square` |
| `captions` | `true` or `false`, for captions in the picture. The captions file is always made |
| `speed` | For a synthetic voice, such as `0.95` |
| `say` | How a synthetic voice should say a word: `say: {Euler: Oiler}` |
| `music` | A sound file next to the script. It plays softly and dips while you talk. It needs a line in `credits` |
| `credits` | A list of lines for the end card |

### Pictures

Open **Every picture** in the program to see most of these working, and copy from it.

| `type:` | Shows | Settings | Steps |
| --- | --- | --- | --- |
| `title` | A title card | `title`, `subtitle`, `kicker` | none |
| `statement` | One or more big sentences | `text`, or `lines` | one a line |
| `points` | A numbered list | `items` | one an item |
| `number` | A number that counts | `values`, `labels`, `suffix`, `prefix` | one a value |
| `equation` | Formulas, written on | `lines`, `notes`, `box: true` | one a line |
| `plot` | Curves, areas and points | `x`, `y`, `curves`, `areas`, `points`, `data`, `xlabel`, `ylabel` | one each, in that order |
| `grid` | What a 2 by 2 matrix does | `matrix`, `vectors`, `span` | 1 shows it, 2 moves it |
| `dots` | A crowd, recoloured and regrouped | `groups`, `changes` | one a change |
| `bars` | Bars that grow | `bars`, `max`, `unit` | one a bar |
| `table` | A table | `head`, `rows` | one a row |
| `diagram` | Boxes joined by arrows | `nodes`, `edges` | one a node |
| `tree` | A probability tree | `root`, `branches` | branches, twigs, results |
| `figure` | A lesson's own drawing, drawn on | `file` (an SVG), `caption` | none |
| `code` | A program, with lines picked out | `code`, `highlight`, `output` | one a highlight, then the output |
| `picture` | A photo or drawing | `file`, `source`, `credit` | none |
| `clip` | A piece of video | `file`, `source`, `credit`, `loop` | none |
| `split` | Two pictures side by side | `left`, `right`, `ratio` | the left's, then the right's |

Every picture can also have a `heading`. Colours are blue, coral, green, gold, violet, teal, ink and muted, or `#rrggbb`. A formula can colour a part: `\color{coral}{x^2} + 1`.

A `picture` or `clip` must say where it comes from: `source: mine`, `source: open` with a `credit`, or `source: ai`.

### Ask a chatbot for a draft

Any free chatbot can write a first script. Paste it the **99% test** script as a pattern, name your topic, and ask for the same format. Then check every fact and number yourself, because chatbots get them wrong, and rewrite it in your words.

## Other languages

Your own voice works in any language, recorded scene by scene. The fonts cover English and other European languages in Latin letters, and Hindi and other languages in Devanagari. Outside English the program finds sentences by your pauses and not by your words, so stop for half a second after each one. It can't cut out repeated sentences there. The synthetic voices read English only.

## Being honest with viewers

- **Your own voice with drawn pictures:** the program adds no note, because nobody is being told anything untrue.
- **A synthetic voice:** the video says "Narration: synthetic voice" for its first seconds and again at the end.
- **A clip or picture made with AI:** it says "Made with AI" under it, and the end card says so too.

YouTube has its own rule. When you upload, it asks whether you used AI. Its help page says you must answer yes for realistic content that AI made or changed, such as a real person seeming to say something they didn't, or a realistic scene that never happened. It says you don't need to for content that is clearly not realistic, such as animation, for help with scripts and captions, or for a copy of your own voice. It does not speak directly about ordinary synthetic narration, so saying so, as this program does, is the safe choice. YouTube can add a label itself, and says that ignoring the rule again and again can lead to removal. This was read on 1 January 2027; read it again before you upload, because it changes: <https://support.google.com/youtube/answer/14328491>

## What this program does not do

- It does not train on other people's YouTube videos. Downloading them in bulk goes against YouTube's terms, and the work belongs to its makers.
- It does not try to pass AI video off as filmed by a person, and it does not copy voices or add fake mistakes to a synthetic one. Its synthetic voices pause the way readers were measured to pause, but they are still easy to tell from a person. Your real voice does that job better.
- It does not train a video model. That takes racks of expensive graphics chips, not a home computer.

## If you have a good graphics card

- **Faster saving.** The program looks for the video chip of an NVIDIA, Intel, AMD or Apple graphics card and uses it if it works. Nothing to set.
- **Generated clips.** With an NVIDIA card that has more than 8 GB of memory, you can make short background clips with an open model and add them as a `clip` with `source: ai`. One example is Wan 2.1, in its small 1.3B size. Its makers give it an Apache 2.0 licence, and say that it needs 8.19 GB of graphics memory and about 4 minutes for a 5 second clip on an RTX 4090: <https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B>. It is a separate program, and this one has not been tested with it.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| Python is needed | Install it from python.org, then open the start file again |
| The parts could not be downloaded | Check the internet. Some office and college networks block it |
| The browser can't use the microphone | Press the microphone or padlock in the address bar, choose Allow, and try again |
| "Not heard clearly, so left out" | Record that scene again, a little slower and closer |
| It names a scene and a line | Fix that line in the script. Quotes around the text solve most of them |
| It is slow, or runs out of memory | Choose **Wide, smaller file** |
| A synthetic voice says a word wrongly | Add `say:` to the settings, as above |

A 2 and a half minute video took about a minute to draw on a computer with 4 processor cores. An older laptop may take several times that.

## For people who like the command line

```
bash start.sh draft eigenvalues-eigenvectors      (on Windows: start.bat draft ...)
bash start.sh check eigenvalues-eigenvectors/script.md
bash start.sh make eigenvalues-eigenvectors/script.md
```

`look` saves a still of every scene, and `make` takes `--voice`, `--size`, `--theme` and `--encoder cpu`.

## Licence

The program is under the MIT licence: use it, change it and share it. THIRD-PARTY.md lists what it is built on. The videos you make are yours. Lesson text and figures come from Polymath, so credit it.
