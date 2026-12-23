# Natural language processing
icon: languages
color: #ad451b
group: Language models and agents
blurb: Cleaning text, TF-IDF, n-grams, word vectors, tagging, translation, BERT and speech.
why: Even for LLM roles, interviewers ask about TF-IDF, embeddings, perplexity and how to evaluate text. These are the roots of today's models.

=== text-preprocessing | Cleaning and normalising text | 1
> Turn messy text into tidy units. How much you clean depends on the model: classic methods need a lot, transformers almost none.
@ Washing vegetables. For a soup (bag of words) you peel and chop. For a salad served whole (a transformer), a rinse is enough.
::flow Raw text > Split into sentences > Tokenise: into words or pieces > Normalise: lower case, spelling > Stem or lemmatise > Remove stop words: maybe

| Step | Example |
|---|---|
| Tokenise | "Don't stop!" → Do, n't, stop, ! |
| Stemming | studies → studi; chops endings by rule |
| Lemmatisation | studies → study, better → good; uses a dictionary and grammar |
| Stop words | drop "the", "is", "of" |

**Regular expressions** find patterns: `\d{4}` is four digits, `\w+@\w+\.\w+` is roughly an email address.

```python
import re
text = "Order #4521 shipped on 2026-12-23 to asha@example.com"
print(re.findall(r"\d{4}-\d{2}-\d{2}", text))       # ['2026-12-23']
print(re.sub(r"\S+@\S+", "<EMAIL>", text))
```

## Edit distance

The fewest insertions, deletions and replacements to turn one word into another. *kitten → sitting* takes 3. It powers spell-checkers and is computed by dynamic programming.

## More data from your text

Swap in synonyms, delete or shuffle words, translate there and back (**back-translation**), or ask an LLM for paraphrases.

**Tools**: NLTK for teaching, spaCy for production pipelines, Hugging Face for transformers.
!! Removing stop words can flip the meaning: "**not** good" becomes "good".
!! Don't stem or strip punctuation before a transformer. It was trained on natural text with its own tokeniser.
%% **Stemming chops. Lemmatising looks it up.**
::play tokeniser, grammar
Q: What is the difference between stemming and lemmatisation?
A: Stemming cuts endings with simple rules: fast, but the result may not be a word ("studi"). Lemmatisation uses vocabulary and part of speech to return the dictionary form ("study", "good" from "better"): slower and more accurate. For search I might stem; when people read the output, I lemmatise.
Q: Which preprocessing steps do you skip when using BERT?
A: Stemming, stop-word removal, lower-casing (for a cased model) and stripping punctuation. The model learned from full sentences and uses all of it. I'd only fix encoding errors, remove HTML, and mask private data.
? Which word shows lemmatisation rather than stemming?
- running → run
+ better → good
- studies → studi
- cats → cat
= Only a dictionary knows that "good" is the base form of "better".
? What is the edit distance between "cat" and "cart"?
- 0
+ 1
- 2
- 4
= Insert one letter, r.

=== bow-tfidf | Bag of words and TF-IDF | 1
> Count the words. Then turn down the ones that appear everywhere, because they tell you nothing.
@ At a cricket match, the word "the" is everywhere and says nothing. "Googly" appears in one report and tells you exactly what it's about.
## Bag of words

One column per word, one row per document, counts inside. Order is lost: "dog bites man" = "man bites dog". Adding **n-grams** ("not good") wins back some of it.

## TF-IDF

$$\text{tfidf}(t,d)=\text{tf}(t,d)\times\log\frac{N}{\text{df}(t)}$$

- **tf**: how often the term occurs in this document.
- **df**: how many of the $N$ documents contain it.

**Worked example.** 1,000 documents. "Virus" occurs 5 times in this one and in 10 documents overall. With log base 10: $5\times\log(1000/10)=5\times2=10$. "The" occurs 40 times and in all 1,000: $40\times\log1=0$.

```python
from sklearn.feature_extraction.text import TfidfVectorizer
docs = ["the cat sat", "the dog sat", "the cat chased the dog"]
X = TfidfVectorizer().fit_transform(docs)
print(X.shape)     # (3, 5): cat, chased, dog, sat, the
```

scikit-learn uses a smoothed version, $\ln\frac{1+N}{1+df}+1$, then scales each row to length 1, so its numbers differ a little.

## BM25: TF-IDF grown up

It adds two ideas: the tenth repeat of a word matters less than the first (saturation), and long documents don't win just by being long. It is still the standard for keyword search, and a tough baseline for semantic search.

## PMI

$\log\frac{P(a,b)}{P(a)P(b)}$: how much more often do two words meet than by chance? High for "New York".
!! Vectors are huge and mostly zero. Keep them **sparse**; calling `.toarray()` on real data can fill your memory.
!! No meaning is captured: "car" and "automobile" are as different as "car" and "banana".
%% **Frequent here, rare elsewhere = important.**
::play text-classifier
Q: What is TF-IDF, and why use it instead of raw counts?
A: It weighs a word by how often it occurs in this document and how rare it is across all of them. Raw counts are dominated by common words such as "the". TF-IDF pushes those towards zero and lifts the words that make a document distinctive, which helps search, clustering and simple classifiers.
Q: When would you still use TF-IDF today?
A: As a fast baseline: with logistic regression it is often within a few points of a transformer on topic classification, trains in seconds, runs on a CPU and is easy to explain. Also for exact matches such as product codes, where embeddings are weak; that is why search systems combine both.
? A word appears in every document. Its IDF (unsmoothed) is
+ 0
- 1
- the number of documents
- infinite
= log(N/N) = log 1 = 0.
? What does BM25 add to TF-IDF?
- Word order and neural embeddings of each term
- Word order
+ Saturation of repeated terms and length normalisation
- Translation
= Repeats count less and less, and long documents get no unfair advantage.

=== ngram-lm | N-gram language models and perplexity | 2
> A language model gives a probability to a sentence. An n-gram model guesses the next word from the last few, by counting.
@ Finishing a friend's sentence: "salt and …" You've heard it so often that you say "pepper".
$$P(w_1\dots w_n)\approx\prod_iP(w_i\mid w_{i-1})\quad\text{(bigram)},\qquad P(b\mid a)=\frac{\text{count}(a\,b)}{\text{count}(a)}$$

**Worked example.** "I am" occurs 40 times and "I" 100 times: $P(\text{am}\mid\text{I})=0.4$.

## Unseen pairs

One pair never seen in training makes the whole sentence impossible. Remedies:

- **Add-one (Laplace)**: $\frac{c+1}{\text{count}(a)+V}$. Simple, but takes too much from real counts.
- **Backoff**: no trigram? Use the bigram.
- **Interpolation**: mix all of them with weights.
- **Kneser–Ney**: asks how many different words a word can follow. The best classic method.

Replace rare words with an `<UNK>` token so that new words have a probability.

## Perplexity

$$PP=\exp\Big(-\frac1N\sum_i\ln P(w_i\mid\text{context})\Big)$$

Read it as "on average the model hesitates between this many words". Lower is better. If every word had probability 1/50, perplexity would be 50.

## Why we moved on

Long contexts need impossible amounts of data ($V^n$ combinations). And an n-gram model can't see that "the cat ran" and "the dog ran" are similar. Neural models share strength through embeddings.
!! You can compare perplexities only for models with the same tokeniser and the same test text.
!! Lower perplexity doesn't guarantee better answers. It measures prediction of text, not truth or helpfulness.
%% **Perplexity = "torn between how many words?"**
::play text-generator
Q: What is perplexity?
A: The exponential of the average negative log-likelihood per token, that is $e^{\text{cross-entropy}}$. A perplexity of 20 means the model is as unsure as if it chose evenly among 20 words each time. It suits comparing models that use the same vocabulary; for usefulness we need task-based evaluation.
Q: Why is smoothing necessary?
A: Even in a huge corpus most valid word pairs never occur. Without smoothing they get probability 0, so any sentence with one of them has probability 0 and infinite perplexity. Smoothing moves a little probability from seen to unseen events.
? A model's average cross-entropy is ln(8). Its perplexity is
- 2.08
- 3
+ 8
- 64
= e^(ln 8) = 8.
? A trigram model predicts a word from
- the previous word
+ the previous two words
- the previous three words
- the whole sentence
= Trigram means three words in total: two of context and one predicted.

=== word-embeddings | Word2Vec, GloVe and embeddings | 1
> You know a word by the company it keeps. Train a small network to predict neighbours, and words with similar neighbours end up close together.
@ You hear: "She poured hot *chana* into a cup and added milk." You've never met the word, but you know it's a drink. Context gave you the meaning.
**One-hot** vectors are huge, and every pair is equally far apart. **Embeddings** are short (100–1,000 numbers) and their positions carry meaning.

## Word2Vec

| | CBOW | Skip-gram |
|---|---|---|
| Predicts | the word from its neighbours | the neighbours from the word |
| Speed | faster | slower |
| Best for | frequent words | rare words, small data |

::fig skipgram || Skip-gram with a window of 2 turns one sentence into many small training pairs.

A full softmax over 100,000 words for each pair is too slow. **Negative sampling** asks an easier question: is this pair real or random? For each real pair, compare with 5 to 20 random ones. **Hierarchical softmax** walks down a tree instead: about 17 steps for 100,000 words.

## GloVe and FastText

- **GloVe** factorises the global table of co-occurrence counts.
- **FastText** adds pieces of words, so it can handle new words and rich endings (useful for Hindi, Turkish, Finnish).

## Meaning as arithmetic

king − man + woman ≈ queen. Compare with cosine similarity.

## Static or contextual?

Word2Vec gives "bank" one vector for river and money alike. **BERT-type** models give each *occurrence* its own vector. For whole sentences, use a model trained for that (Sentence-BERT), not a plain average.
!! Embeddings absorb bias from text, such as linking jobs with genders. Test for it.
!! Opposites often sit close: "hot" and "cold" appear in the same contexts.
%% **CBOW: context → word. Skip-gram: word → context.**
::play word-vectors
Q: Explain Word2Vec in simple terms.
A: "We play a guessing game: given a word, guess the words around it. A small network learns this from billions of sentences. We throw away the guesses and keep the network's internal numbers for each word. Because words used in similar places need similar numbers, 'doctor' and 'nurse' end up near each other."
Q: Why negative sampling?
A: The full softmax would update every word in the vocabulary for each training pair. Negative sampling turns the task into a few yes/no questions, one true neighbour and a handful of random words, so each step touches only a few vectors. Random words are drawn in proportion to frequency to the power of 0.75, which gives rare words a bit more chance.
? Which model predicts the surrounding words from the centre word?
- CBOW
+ Skip-gram
- TF-IDF
- GloVe
= Skip-gram goes from word to context; CBOW goes the other way.
? What can FastText do that Word2Vec can't?
- Use cosine similarity
+ Build a vector for a word it has never seen
- Give different vectors to one word in different sentences
- Translate
= It adds up vectors of the word's character pieces.

=== text-classification | Text classification and sentiment | 1
> Start simple: TF-IDF with logistic regression. Move to a fine-tuned transformer or an LLM only if the gain is worth the cost.
@ Sorting post. A clerk who scans for key words is quick and usually right. A clerk who reads every letter is slower and understands sarcasm.
| Approach | Labels needed | Cost | When |
|---|---|---|---|
| Rules, word lists | none | tiny | clear keywords |
| TF-IDF + logistic regression | hundreds | tiny | baseline; topics |
| Embeddings + small classifier | tens to hundreds | low | few labels |
| Fine-tuned BERT | thousands | medium | best accuracy at scale |
| LLM, zero- or few-shot | 0 to 20 | high per call | no labels, changing classes |

A good route: use an LLM to label data, check a sample by hand, then train a small fast model on it.

## Why sentiment is hard

Negation ("not bad at all"), sarcasm ("great, another delay"), mixed opinions ("lovely food, awful service"), domain ("unpredictable" is good for a film, bad for a car). **Aspect-based** sentiment gives a score per topic: food +, service −.

**VADER** is a ready-made word list with rules for capitals, "very" and "!!!". Good for social media without training.

## Judging it

Classes are rarely balanced, so report macro F1 and read the confusion matrix. Then read 50 errors: it teaches more than any metric.
!! Check how well *people* agree first. If two annotators agree only 80% of the time, 95% isn't a realistic target. **Cohen's kappa** measures agreement beyond chance.
%% **Baseline first. Transformer if it pays.**
::play sentiment, text-classifier
Q: You must classify support tickets into 12 categories and have 300 labelled examples. What do you do?
A: With 25 per class, I'd embed tickets with a pre-trained sentence model and train logistic regression, using stratified cross-validation and macro F1. I'd compare with an LLM given the category definitions and a few examples. Then I'd use the better one to pre-label more tickets for people to check, and retrain. Unsure tickets go to a person.
Q: What evaluation metrics do you use for multi-class text classification?
A: Macro F1 if small classes matter, weighted F1 or accuracy if overall volume matters, plus precision and recall per class and the confusion matrix. If the classes have different costs, such as "urgent", I set a recall target for those.
? "The food was great but the waiter was rude" is best handled by
- document-level sentiment
+ aspect-based sentiment
- stemming
- topic modelling
= Two opinions about two things: one label can't capture both.
? The best first model for classifying news topics with 5,000 labelled articles is
- training a transformer from scratch
+ TF-IDF with logistic regression
- a GAN
- k-means
= Fast, strong for topics, and a baseline that anything fancier has to beat.

=== sequence-labelling | Tagging: POS, NER, HMMs and CRFs | 2
> Give each word a label, using its neighbours as clues.
@ "I can can the can." You know the first is a helper, the second a verb and the third a thing, because of where they stand.
- **POS tagging**: noun, verb, adjective…
- **NER**: people, places, organisations, dates.
- **Parsing**: how words depend on each other. *Dependency* parsing draws arrows between words (subject → verb). *Constituency* parsing builds a tree of phrases.

## BIO tags

Names can span several words. **B** begins, **I** is inside, **O** is outside.

| Ankit | Gupta | studied | in | New | Delhi |
|---|---|---|---|---|---|
| B-PER | I-PER | O | O | B-LOC | I-LOC |

## Hidden Markov model

Hidden states (tags) follow a Markov chain; each emits a word.

$$P(\text{tags},\text{words})=\prod_iP(t_i\mid t_{i-1})\,P(w_i\mid t_i)$$

**Viterbi** finds the best tag sequence by dynamic programming in $O(nT^2)$ steps, instead of trying all $T^n$ sequences.

## From HMM to transformer

| Model | Strength |
|---|---|
| HMM | simple, generative, few features |
| CRF | uses any features (capital letter, suffix); scores the whole sequence |
| BiLSTM + CRF | learns features; the CRF keeps tags legal |
| Fine-tuned BERT | best accuracy |

A CRF layer learns that I-LOC can't follow B-PER.

## Scoring NER

Count whole entities, not words. "New" tagged without "Delhi" is wrong. Report **entity-level F1**.
!! Transformers split words into pieces. When preparing labels, label the first piece and ignore the others (−100 in PyTorch).
%% **B-I-O: Begin, Inside, Out.** Viterbi = the best path, not the best steps.
::play grammar
Q: How would you extract company names and amounts from invoices?
A: Amounts and dates: regular expressions with checks. Company names: a fine-tuned NER model, or a layout-aware model if position on the page matters. If there is little data, an LLM returning JSON against a schema, with validation. I'd measure field-level precision and recall, send low-confidence fields to a person, and use the corrections as training data.
Q: HMM or CRF: what is the difference?
A: An HMM is generative: it models how tags produce words and assumes each word depends only on its tag. A CRF is discriminative: it models tags given the whole sentence, so it can use overlapping features such as capitals, suffixes and neighbouring words, and it scores the entire sequence. CRFs usually do better, but train more slowly.
? In BIO tagging, "New York Times" as one organisation is
- B-ORG B-ORG B-ORG
+ B-ORG I-ORG I-ORG
- O B-ORG I-ORG
- I-ORG I-ORG I-ORG
= B marks the first word and I the rest of the same entity.
? What does the Viterbi algorithm find?
- The most likely tag for each word separately
+ The most likely sequence of tags as a whole
- The number of hidden states
- The word probabilities
= The best sequence can differ from the sequence of individually best tags.

=== topic-modelling | Topic modelling | 2
> Find the themes in a pile of documents without reading them. Each document is a mix of topics, and each topic is a mix of words.
@ Smoothies. Each glass is a mix of fruits. You taste a hundred glasses and work out which fruits exist and how much of each is in every glass.
## LDA (latent Dirichlet allocation)

It imagines how documents are written: pick a mix of topics; for each word, pick a topic from the mix, then a word from the topic. Then it works backwards from the words.

- $\alpha$ low: each document has few topics.
- $\beta$ low: each topic has few words.

You choose the number of topics $K$. LDA gives word lists such as *match, team, goal, coach*; **you** name it "sport".

## NMF

Factorise the TF-IDF table into two tables with no negative numbers: documents × topics and topics × words. Fast, and often clearer for short texts.

## The modern way

::flow Embed documents > Reduce: UMAP > Cluster: HDBSCAN > Name: top TF-IDF words per cluster, or an LLM || This is the idea behind BERTopic.

## Choosing K

**Coherence**: do the top words of a topic occur together in real texts? Plus common sense: can people name the topics?
!! Don't confuse the two LDAs: latent **Dirichlet** allocation (topics) and linear **discriminant** analysis (classification).
!! Remove stop words, or every topic will be "the, of, and".
%% **Documents are smoothies, topics are fruits.**
Q: Explain LDA to a manager.
A: "We have 10,000 customer comments. This method finds groups of words that keep turning up together, such as 'late, courier, parcel'. Each group is a theme. It then tells us how much of each theme every comment contains, so we can see that delivery complaints doubled in March. It doesn't name the themes; we do."
Q: How do you evaluate a topic model without labels?
A: Topic coherence as a number; the "intruder" test, where people spot a word that doesn't belong; how stable topics are when I rerun; and whether they are useful for the decision at hand. Low perplexity alone doesn't mean that people find the topics meaningful.
? In LDA, a topic is
- a label written by a person
+ a probability distribution over words
- one document chosen as the best example
- a cluster of users
= Each topic gives every word a probability; the highest ones suggest its theme.
? Which preprocessing step matters most before LDA?
- Adding punctuation
+ Removing stop words
- Translating to English
- Making all documents equal in length
= Otherwise the most common words fill every topic.

=== seq2seq-metrics | Translation, summaries and how to score them | 1
> An encoder reads, a decoder writes, and attention lets the writer look back at the right words. Scoring compares the output with references.
@ An interpreter who listens to a whole speech and then translates from memory will forget. Give her the transcript, and she can glance at the right line for each word. That's attention.
## Encoder–decoder

The first versions squeezed the whole sentence into one vector: a **bottleneck**. **Attention** (2014) lets the decoder take a weighted look at all encoder states at every step.

In training we feed the *correct* previous word (**teacher forcing**). In use, the model sees its own words, so small errors can snowball (**exposure bias**).

## Two kinds of summary

- **Extractive**: choose the most important sentences. Safe wording. **TextRank** ranks sentences the way PageRank ranks pages.
- **Abstractive**: write new sentences. More natural, but may invent facts.

## Scores

| Metric | Compares | For |
|---|---|---|
| BLEU | n-gram **precision**, with a penalty for being short | translation |
| ROUGE-N | n-gram **recall** (often F1) | summaries |
| ROUGE-L | longest common subsequence | summaries |
| METEOR | also stems and synonyms | translation |
| BERTScore | similarity of embeddings | both |
| Exact match, F1 | words of the answer | question answering |
| WER | word errors | speech |

**Worked example.** Reference: "the cat sat on the mat" (6 words). Output: "the cat sat" (3 words). ROUGE-1 recall = 3/6 = 0.5; precision = 3/3 = 1. BLEU adds a brevity penalty of $e^{1-6/3}=0.37$, because precision alone would reward being too short.

## Question answering

*Extractive*: mark the start and end of the answer in a passage (as in SQuAD). *Generative*: write it, often after retrieval (RAG).
!! BLEU and ROUGE count matching words. "The film was not good" and "The film was good" overlap almost fully.
!! For long or creative output, use people or an LLM judge as well.
%% **B**LEU = **b**e precise. **R**OUGE = **r**ecall.
::play summariser
Q: What is the difference between BLEU and ROUGE?
A: BLEU asks: of the n-grams I produced, how many are in the reference? That is precision, with a penalty for short output; used for translation. ROUGE asks: of the n-grams in the reference, how many did I cover? That is recall; used for summaries. Both ignore meaning, so I pair them with BERTScore or human review.
Q: Why was attention invented?
A: Encoder–decoder RNNs pressed the whole input into one fixed vector, so long sentences lost detail. Attention lets the decoder compute, for each output word, weights over all input positions and use their weighted average. Quality on long sentences rose, and the weights show roughly which words align.
? A summary contains every key phrase of the reference, plus a lot of extra text. It will have
+ high ROUGE recall and low precision
- low recall and high precision
- high BLEU
- a WER of 0
= It covers the reference (recall), but much of what it says isn't there (precision).
? What is teacher forcing?
- Training with the outputs of a larger teacher model
+ Feeding the correct previous token during training
- Forcing the model to stop
- Using labels at test time
= It makes training faster and steadier, but the model must later live with its own outputs.

=== bert-finetuning | BERT and fine-tuning for language tasks | 1
> BERT reads a sentence in both directions at once by filling in blanks. Add a small layer on top and fine-tune it for your task.
@ A fill-in-the-blanks exercise: "The ___ barked all night." You use the words on both sides. BERT did billions of these.
## Pre-training

- **Masked language modelling**: hide 15% of the tokens and predict them. (Of those, 80% become `[MASK]`, 10% a random word and 10% stay.)
- **Next sentence prediction**: does B follow A? Later models such as RoBERTa dropped it.

BERT-base: 12 layers, 768 dimensions, 12 heads, 110 million parameters, up to 512 tokens.

## Fine-tuning by task

| Task | What you add |
|---|---|
| Classify a sentence | a layer on the `[CLS]` token |
| Tag each word (NER) | a layer on every token |
| Extractive question answering | two layers: start and end |
| Compare two sentences | `[CLS] A [SEP] B [SEP]` |

Settings that usually work: learning rate 2e-5 to 5e-5, 2–4 epochs, batch 16–32, short warm-up.

## The family

**RoBERTa**: trained longer, better. **DistilBERT**: 40% smaller, 60% faster, keeps about 97% of the language understanding. **DeBERTa**: better position handling. **ModernBERT**: longer context and faster. **Sentence-BERT**: makes sentence vectors you can compare.

## Bi-encoder or cross-encoder?

- **Bi-encoder**: embed each text alone. Fast; can be stored. For searching millions.
- **Cross-encoder**: read both texts together. More accurate, slow. For **re-ranking** the top 50.

**Natural language inference** (does A imply B, contradict it, or neither?) allows **zero-shot classification**: test "This text is about sport".
!! Raw BERT `[CLS]` vectors are poor for similarity. Use a sentence-embedding model.
!! Texts over 512 tokens are cut silently. Split them, or use a long-context model.
%% **BERT reads (encoder). GPT writes (decoder).**
Q: How does BERT work?
A: It is a stack of transformer encoder layers. Each token attends to all others in both directions, so its vector depends on the full context. It is pre-trained by predicting masked words on huge text, then fine-tuned with a small extra layer for tasks such as classification or NER. It understands text well, but isn't built to generate it.
Q: Would you still use BERT now that we have LLMs?
A: Yes: for high-volume classification, tagging, embedding and re-ranking. It is far smaller, answers in milliseconds, runs on modest hardware, keeps data in-house and gives steady scores. I'd use an LLM when labels are missing, the task needs reasoning or writing, or categories change often.
? In BERT's pre-training, what share of tokens is selected for prediction?
- 5%
+ 15%
- 50%
- 80%
= Of that 15%, 80% are replaced by [MASK].
? You need to find the best 10 of 5 million documents for a query. The usual design is
- a cross-encoder that scores the query against all 5 million documents
+ a bi-encoder to fetch candidates, then a cross-encoder to re-rank
- BERT with a [CLS] classifier only
- a unigram model
= A cross-encoder is too slow for millions, but excellent for the last few dozen.

=== speech | Speech and audio basics | 3
> Turn sound into a picture of frequencies over time, then treat it like an image or a sequence.
@ Sheet music shows which notes sound at each moment. A spectrogram is sheet music for any sound.
::flow Sound wave: 16,000 numbers a second > Frames: 25 ms, every 10 ms > Fourier transform: which frequencies? > Mel scale: spaced as we hear > Model > Text

- **Sampling rate**: samples per second. To capture a frequency $f$, you need more than $2f$ samples a second (**Nyquist**). Speech commonly uses 16 kHz; CDs use 44.1 kHz.
- **Mel spectrogram**: finer at low pitch, where our ears are more sensitive.
- **MFCCs**: a compact summary of it, used by classic systems.

## Recognition

Older systems: HMMs with Gaussian mixtures, a pronunciation dictionary and a language model. Today: one network, end to end.

- **CTC**: emits a letter or a blank per frame, then merges repeats: `hh-e-ll-l-oo` → "hello". No alignment needed.
- **wav2vec 2.0**: self-supervised on raw audio, then fine-tuned with little text.
- **Whisper**: an encoder–decoder transformer trained on a vast amount of web audio; handles many languages.

## Scoring

$$WER=\frac{S+D+I}{N}$$

Substitutions, deletions and insertions, divided by the words in the reference.

**Worked example.** Said: "turn on the light" (4 words). Heard: "turn off light". One substitution, one deletion: $2/4=50\%$.

Other tasks: speaker recognition (who?), **diarisation** (who spoke when?), text to speech, emotion, wake words.
!! WER can go above 100% if the system inserts many words.
!! Accents, noise and children's voices are where systems fail. Test each group.
%% **Wave → frames → frequencies → Mel → words.**
::play spectrogram
Q: Why do we convert audio into a Mel spectrogram?
A: Raw audio has thousands of samples per second, and neighbouring samples mean little. A spectrogram shows which frequencies are present over time, much more compactly. The Mel scale matches human hearing, with more detail at low frequencies, which keeps what matters for speech. Newer models can learn from raw waves, but Mel input remains a strong default.
Q: How would you build a voice assistant for a call centre?
A: Streaming recognition with a voice-activity detector, language understanding (an intent model or an LLM with tools), then text to speech. Keep total delay well under a second by streaming each stage and allowing interruptions. Measure task completion, WER by accent and noise level, and hand over to a person when confidence is low. Mask card numbers in recordings and transcripts.
? Reference: "book a table for two" (5 words). Output: "book table for two". What is the WER?
- 0%
+ 20%
- 25%
- 80%
= One deletion out of five reference words.
? To capture sounds up to 8 kHz, you must sample at more than
- 4 kHz
- 8 kHz
+ 16 kHz
- 44.1 kHz
= Nyquist: more than twice the highest frequency.
