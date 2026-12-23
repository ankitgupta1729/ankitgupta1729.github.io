# Transformers and LLMs
icon: sparkles
color: #7440c4
group: Language models and agents
blurb: Tokens, attention, training, decoding, fine-tuning, alignment and fast inference.
why: These are now standard questions in ML, AI engineer and many data science interviews. Be ready to draw attention on a whiteboard and to estimate memory.

=== tokenisation | Tokenisation | 1
> Models don't read words. They read tokens: common pieces of text, each with a number.
@ Lego. You don't need a special brick for every castle. A few thousand common bricks build anything, even words nobody has written before.
| Split by | Vocabulary | Problem |
|---|---|---|
| Words | huge | unknown words |
| Characters | tiny | very long sequences |
| **Subwords** | 30,000 to 200,000 | the best of both |

## Byte-pair encoding (BPE)

Start with characters. Find the most frequent neighbouring pair, merge it into a new token, repeat.

::sim bpe

**Relatives.** *WordPiece* (BERT) merges the pair that raises likelihood most and marks continuations with `##`. *Unigram* (used in SentencePiece) starts big and prunes. *Byte-level* BPE starts from bytes, so nothing is ever unknown.

## Rules of thumb

In English, 1 token ≈ 4 characters ≈ ¾ of a word. 1,000 words ≈ 1,300 tokens. Hindi, Tamil and code often need more tokens for the same meaning, so they cost more.

## Why it explains odd behaviour

- Counting the r's in "strawberry" is hard: the model sees chunks, not letters.
- Arithmetic slips: "12345" may be split as "123" + "45".
- A trailing space in a prompt can change the answer.
!! A model and its tokeniser are a pair. Using another tokeniser gives nonsense.
!! Price, speed and context limits are counted in tokens, not words.
%% **Start with letters, merge the popular pairs.**
::play tokeniser
Q: Why do LLMs use subword tokenisation?
A: Words would need a huge vocabulary and still fail on new ones. Characters would make sequences very long, and attention cost grows with the square of length. Subwords keep common words whole and build rare ones from pieces, so the vocabulary stays moderate and nothing is unknown.
Q: How does BPE training work?
A: Split the text into characters (or bytes), count all adjacent pairs, merge the most frequent into a new token, and repeat until the vocabulary has the size you want. At use time, apply the same merges in the same order.
? About how many tokens is a 3,000-word English report?
- 750
- 3,000
+ 4,000
- 12,000
= One token is about three quarters of a word: 3,000 / 0.75 = 4,000.
? In the first step of BPE, "low lower lowest" gives which kind of merge?
+ The most frequent neighbouring pair, such as l + o
- The longest word that appears more than once
- The rarest letter
- Random letters
= BPE always merges the pair that occurs most often.

=== attention | Self-attention | 1
> Each word asks a question, every word offers a label, and the matches decide whose information gets mixed in.
@ A library. Your **query** is what you're looking for. Each book has a **key** on its spine. You compare, then read the **values** (contents) of the best matches, and blend them.
"The animal didn't cross the street because **it** was tired." What is *it*? Attention lets "it" look at every word and pull in information mainly from "animal".

$$\text{Attention}(Q,K,V)=\text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V$$

::flow Project: each token makes Q, K and V > Score: Q · K for each pair > Scale: divide by √d > Softmax: weights that add to 1 > Mix: weighted sum of V

::fig attention || A row shows where one word looks. Darker means more attention.

## A tiny example

One query and two keys with scores 2 and 0 (after scaling). Softmax: $e^2=7.39$ and $e^0=1$, so the weights are 0.88 and 0.12. If the values are 10 and 20, the output is $0.88\times10+0.12\times20=11.2$.

## Why divide by √d?

A dot product of $d$ random numbers with variance 1 has variance $d$. With $d=64$, scores are typically around ±8, softmax becomes nearly 0/1, and gradients vanish. Dividing by $\sqrt{64}=8$ brings them back to about ±1.

## Masks

- **Causal mask**: a word may not look ahead. Set future scores to $-\infty$. Needed for text generation.
- **Padding mask**: ignore the filler.

```python
import numpy as np
def attention(Q, K, V, causal=False):
    s = Q @ K.T / np.sqrt(K.shape[1])
    if causal: s[np.triu_indices_from(s, 1)] = -np.inf
    w = np.exp(s - s.max(1, keepdims=True)); w /= w.sum(1, keepdims=True)
    return w @ V, w
rng = np.random.default_rng(0); X = rng.normal(size=(4, 8))
out, w = attention(X, X, X, causal=True)
print(out.shape, w.sum(1), w[0])   # each row adds to 1; word 1 sees only itself
```

## Cost

Every token looks at every other: time and memory grow as $n^2$. Twice the text, four times the attention.
!! Self-attention: Q, K and V come from the same text. **Cross-attention**: Q from the decoder, K and V from the encoder.
!! Attention weights are not a reliable explanation of *why* a model answered as it did.
%% **Query asks, Key matches, Value answers.**
::play attention
Q: Explain self-attention to a beginner.
A: "In a meeting, each word wants to know which other words matter to it. It sends out a question (query). Each word holds up a name badge (key). Where question and badge match well, the word listens closely to what that person says (value). At the end, each word's meaning is updated with what it heard."
Q: Why do we need separate Q, K and V matrices?
A: Because looking for something, being found and passing on information are different jobs. If the same vector did all three, each word would mostly attend to itself, and the relation would be symmetric. Separate projections allow "it" to look for "animal" without "animal" looking for "it".
Q: What is the complexity of self-attention, and how is it reduced?
A: $O(n^2d)$ time and $O(n^2)$ memory for scores with $n$ tokens. **FlashAttention** computes the same result without storing the full score table. Sliding-window or sparse attention looks at only part of the text. Linear attention and state-space models such as Mamba change the maths to grow linearly, with trade-offs.
? Why are attention scores divided by √d_k?
- To make each row of weights add up to 1
+ To stop softmax from saturating when vectors are long
- To save memory
- To hide future tokens
= Large scores make softmax almost one-hot, with tiny gradients.
? In a GPT-style model, the causal mask makes sure that
- padding is ignored
+ a token can't attend to later tokens
- all attention weights are equal
- attention is symmetric
= Otherwise it could see the answer it is trying to predict.

=== transformer | The transformer, piece by piece | 1
> A transformer repeats one block: words talk to each other (attention), then each word thinks alone (feed-forward), with shortcuts and normalisation to keep it stable.
@ An office. Meeting, then desk work, then meeting, then desk work. After twelve rounds, everyone understands the project.
::fig transformer || One decoder block, repeated N times.

::flow Tokens > Embeddings + position > N blocks: attention, feed-forward > Linear: a score for each token in the vocabulary > Softmax: probability of the next token

## Inside a block

1. **Multi-head attention.** Several attentions run side by side, each in a smaller space: one may follow grammar, another names. With $d=768$ and 12 heads, each works in 64 dimensions. The results are joined and mixed.
2. **Feed-forward network.** Two linear layers with GELU in between, usually 4 times wider in the middle. Applied to each token alone. It holds most of the parameters, and much of the stored knowledge.
3. **Residual connections** around both: $x+f(x)$.
4. **Layer norm.** Modern models apply it *before* each part (**pre-norm**), which trains more stably.

## Three shapes

| Shape | Sees | Good at | Examples |
|---|---|---|---|
| Encoder only | both directions | understanding, embeddings | BERT |
| **Decoder only** | the past | writing | GPT, Llama, Claude |
| Encoder–decoder | input fully, output so far | translating, summarising | T5, BART |

## Counting parameters

For one block with width $d$: attention needs $4d^2$ (Q, K, V, output), and the feed-forward part $8d^2$. In total $\approx12d^2$. GPT-2 small: $d=768$, 12 blocks: $12\times12\times768^2\approx85$ million, plus $50{,}257\times768\approx39$ million for embeddings: about 124 million. ✓
!! Without position information, attention sees a *set* of words: "dog bites man" = "man bites dog".
!! More heads don't add parameters. They split the same width into more parts.
%% **Talk, think, repeat.** Attention = talk. Feed-forward = think.
Q: Walk me through the transformer architecture.
A: Text becomes tokens, then vectors, and position is added. These pass through N identical blocks. Each has multi-head self-attention, where tokens exchange information, and a feed-forward network, which processes each token alone; both have residual connections and layer norm. At the end, a linear layer scores each vocabulary token, and softmax turns scores into probabilities. The original had an encoder for the input and a decoder with masked self-attention plus cross-attention; most LLMs today keep only the decoder.
Q: Why were transformers such a step beyond RNNs?
A: Any two words connect directly, however far apart. All positions are computed in parallel, so training uses GPUs fully and scales to huge data. Residuals and normalisation allow depth. The price is cost that grows with the square of length and the need to add position.
Q: What does the feed-forward layer do?
A: Attention mixes information between tokens but is mostly a weighted average. The feed-forward layer adds non-linear processing for each token. Research suggests that it works like a key–value memory for facts. It holds about two thirds of a block's parameters.
? A model has width 1,024 and 16 heads. What is the size of each head?
- 16
+ 64
- 128
- 1,024
= 1,024 / 16 = 64.
? Which model is decoder-only?
- BERT
- T5
+ GPT
- The original transformer
= GPT keeps the masked decoder stack and predicts the next token.

=== positions | Positional encoding and RoPE | 2
> Attention has no sense of order, so we add it. Modern models rotate the query and key vectors by an angle that depends on position.
@ Clock hands. Every word turns its hand a bit further than the word before. To see how far apart two words are, you compare the angle between their hands. It doesn't matter what time it is.
| Method | How | Note |
|---|---|---|
| Sinusoidal | add sine and cosine waves of many frequencies | original paper; nothing to learn |
| Learned | one vector per position | BERT, GPT-2; can't go beyond its limit |
| **RoPE** | rotate Q and K by position | Llama and many others; encodes *distance* |
| ALiBi | subtract a penalty that grows with distance | simple, extends well |

## Sinusoidal

$$PE_{(pos,2i)}=\sin\frac{pos}{10000^{2i/d}},\quad PE_{(pos,2i+1)}=\cos\frac{pos}{10000^{2i/d}}$$

Like the digits of a clock: some waves tick fast, others slowly, so each position gets a unique pattern.

## RoPE

Take pairs of numbers in Q and K as points on a plane and rotate them by $\theta\cdot pos$. The dot product of two rotated vectors depends only on the *difference* of positions. Nothing is added to the embedding, and nothing extra is learned.

## Longer contexts

A model trained on 8,000 tokens is confused at position 100,000. **Position interpolation** and **YaRN** slow the rotation so that long texts fit the range it knows, followed by a little extra training.
!! A long context window isn't perfect memory. Models often use the beginning and end better than the middle ("**lost in the middle**").
%% **Attention sees a bag of words. Position puts them in line.**
Q: Why do transformers need positional encoding?
A: Self-attention treats its input as a set: shuffle the words and each output is the same, only shuffled. Word order carries meaning, so we inject position, either by adding a vector to the embedding or by rotating queries and keys (RoPE).
Q: What are the advantages of RoPE?
A: It encodes relative distance directly in the attention score, adds no parameters, works with a KV cache, and can be stretched to longer contexts by changing the rotation speed. That is why it has become the usual choice in open LLMs.
? RoPE applies position information to
- the values
- the token embeddings, by addition
+ the queries and keys, by rotation
- the output layer
= Only Q and K are rotated, so that their dot product reflects relative distance.
? Without any positional information, a transformer encoder would treat "man bites dog" and "dog bites man"
+ as the same set of words
- as different sentences
- as an error
- as two languages
= Attention alone doesn't know about order.

=== pretraining-scaling | Pre-training, scaling laws and data | 2
> Pre-training is one simple game, guess the next token, played trillions of times. More compute helps in a predictable way, if data grows along with the model.
@ A child who has read the whole library while always covering the next word and guessing it. To guess well, she has to learn grammar, facts and a bit of logic.
## The stages of building an LLM

::flow Pre-training: next token, trillions of them > Mid-stage: domain or longer context (optional) > SFT: examples of good answers > Preference and RL training: which answer is better? > Evaluation and red-teaming > Deployment

$$L=-\frac1N\sum_t\ln P(x_{t+1}\mid x_1\dots x_t)$$

## Scaling laws

Loss falls smoothly, as a power law, with model size, data and compute. The **Chinchilla** study (2022) found many models were too big for their data: for a fixed compute budget, use about **20 tokens per parameter**. So 7 billion parameters → about 140 billion tokens.

In practice teams now train smaller models on far *more* than that (Llama 3 8B used about 15 trillion tokens), because a smaller model is cheaper to *run* for years.

Training compute ≈ $6\times$ parameters $\times$ tokens. For 7B and 140B tokens: $6\times7\text{e}9\times1.4\text{e}11\approx5.9\text{e}21$ operations.

## Data beats tricks

Remove duplicates, filter by quality, mix in code and books, keep test questions out (**contamination**), and respect licences and privacy. Synthetic data helps, but a model trained only on model output slowly degrades (**model collapse**).

## In-context learning

Large models can pick up a task from a few examples in the prompt, with no weight changes. This was the big surprise of GPT-3 (175 billion parameters, 2020).
!! A base model continues text. It doesn't *answer*: ask it a question and it may write more questions. Instruction tuning changes that.
!! High benchmark scores may come from test questions that leaked into the training data.
%% **Chinchilla: 20 tokens for every parameter.**
Q: What are scaling laws, and why do they matter?
A: They describe how loss falls predictably as parameters, data and compute grow. That lets teams train small models first and forecast a large one before spending millions. Chinchilla showed that model and data should grow together. When inference cost matters, it pays to train a smaller model on more data than that optimum.
Q: What is the difference between a base model and an instruct model?
A: A base model has only learned to continue text. An instruct (chat) model has been further trained with example dialogues and preferences, so it follows instructions, keeps to a format and declines harmful requests. For fine-tuning on a special domain you may start from either; for direct use, choose the instruct model.
? By the Chinchilla rule, a 10-billion-parameter model should see about
- 10 billion tokens
- 20 billion tokens
+ 200 billion tokens
- 20 trillion tokens
= 20 tokens per parameter × 10 billion.
? Few-shot prompting works without
- a tokeniser
+ updating the model's weights
- any examples in the prompt
- a context window
= The examples are only in the prompt. This is in-context learning.

=== decoding | Decoding: temperature, top-k, top-p | 1
> The model gives a probability to every next token. Decoding is how you choose one.
@ Ordering at a restaurant. Greedy: always the most popular dish. Temperature: how adventurous you feel. Top-p: only consider dishes that together make up 90% of all orders.
::sim sampler

| Method | How | Use |
|---|---|---|
| Greedy | always the top token | extraction, facts |
| Beam search | keep the best $k$ partial sentences | translation |
| Temperature $T$ | divide logits by $T$ before softmax | creativity dial |
| Top-k | sample from the $k$ best | cut the tail |
| Top-p (nucleus) | the smallest set with total probability ≥ $p$ | adapts to how sure the model is |
| Min-p | drop tokens below a share of the top one | steadier at high $T$ |

$$P_i=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}$$

$T<1$ sharpens, $T>1$ flattens, and $T\to0$ becomes greedy.

**Worked example.** Probabilities: 0.5, 0.3, 0.15, 0.05. Top-p = 0.9: take $0.5+0.3+0.15=0.95\ge0.9$, so three tokens stay. Rescaled: 0.526, 0.316, 0.158.

## Other controls

- **Repetition penalty**: lowers the score of tokens already used.
- **Stop sequences** and **max tokens**: when to end.
- **Constrained decoding**: allow only tokens that fit a grammar or JSON schema, so the output always parses.
- **Self-consistency**: sample several answers and take the most common one.
!! Temperature 0 doesn't guarantee identical outputs on real servers: batching and floating-point order can cause small differences.
!! Temperature 0 doesn't stop hallucinations either. It gives the most *likely* wrong answer.
%% **T = mood, k = how many, p = how much.**
::play text-generator
Q: What does temperature do, and what would you choose?
A: It divides the scores before softmax. Low values concentrate probability on the best tokens; high ones spread it out. I'd use 0 to 0.3 for extraction, code and facts; about 0.7 for general chat; 0.8 to 1.0 for brainstorming. I'd adjust temperature or top-p, not both at once. Some reasoning models fix these settings.
Q: Why is beam search rare in chatbots?
A: It looks for the single most probable text, which tends to be bland and repetitive for open-ended writing, and it costs $k$ times more. It suits tasks with one best output, such as translation.
? The next-token probabilities are 0.6, 0.25, 0.1, 0.05. How many tokens remain with top-p = 0.8?
- 1
+ 2
- 3
- 4
= 0.6 alone is below 0.8; adding 0.25 gives 0.85, which reaches it.
? Raising the temperature makes the distribution
- sharper
+ flatter
- unchanged
- always uniform
= Differences between scores shrink, so unlikely tokens get more chance.

=== finetuning-lora | Fine-tuning, LoRA and QLoRA | 1
> Full fine-tuning rewrites every weight. LoRA freezes the model and trains a thin add-on instead.
@ A printed textbook. Full fine-tuning reprints it. LoRA adds sticky notes: cheap, small, and you can swap them for another subject.
## Do you need to fine-tune at all?

::flow Better prompt > Few examples > Retrieval (RAG) > Fine-tune || Try from left to right. Stop as soon as it works.

- **RAG** when the model lacks *facts*, or facts change.
- **Fine-tuning** when it lacks *behaviour*: style, format, a narrow skill, or to make a small model do a big model's job.

## LoRA

$$W'=W+\frac{\alpha}{r}BA$$

$W$ is frozen. $A$ is $r\times d_{in}$, $B$ is $d_{out}\times r$, with rank $r$ of 8 to 64. $B$ starts at zero, so training begins exactly at the original model.

**Worked example.** A $4096\times4096$ matrix has 16.8 million weights. With $r=8$: $2\times4096\times8=65{,}536$. That is 0.39%.

::sim lora

**QLoRA**: store the frozen model in 4-bit (NF4) and train LoRA on top. A 7B model then fits a single consumer GPU.

| Method | What is trained |
|---|---|
| Full | everything |
| LoRA, QLoRA | small matrices |
| Prefix or prompt tuning | a few virtual tokens |
| Adapters | small layers in between |

## Data

500 excellent examples beat 50,000 sloppy ones. Same format as in use; include hard cases and "I don't know"; hold out a test set; remove duplicates and private data.
!! Fine-tuning is a poor way to add facts. It can even raise hallucination, because it teaches the model to state things it doesn't really know.
!! **Catastrophic forgetting**: heavy training on one task spoils others. Check general skills too.
%% **Facts change → RAG. Behaviour changes → fine-tune.**
Q: RAG or fine-tuning: how do you decide?
A: Ask what is missing. If it's knowledge that is private or changes often, use RAG: easy to update, and it can cite sources. If it's a consistent style, a strict format, special vocabulary or lower cost with a small model, fine-tune. They combine well: a fine-tuned model that uses retrieved passages properly. I start with prompting and RAG, as they are faster and easier to undo.
Q: Explain LoRA and why it works.
A: The change needed to adapt a large model appears to have low rank, so it can be written as the product of two thin matrices. We freeze the original weights and train only those, typically under 1% of the parameters. That saves memory (no gradients or Adam states for the big weights), gives a file of a few megabytes, lets you swap adapters per customer, and can be merged into the weights so there is no extra delay.
Q: When is a smaller model (say 7B) better than a larger one (say 14B or 70B)?
A: For narrow, well-defined tasks such as classification, extraction, routing or short rewrites; when latency, cost or running on a device matters; when data must stay on your own hardware; and when you have enough examples to fine-tune. The larger one is better for multi-step reasoning, long context, rare languages and open questions. I'd decide with an evaluation set, choosing the smallest model that passes.
? How many trainable parameters does LoRA with r = 4 add to a 1000 × 1000 matrix?
- 4,000
+ 8,000
- 16,000
- 1,000,000
= 1000 × 4 + 4 × 1000 = 8,000.
? A company's policy documents change every week. The best way to give a chatbot this knowledge is
- fine-tune weekly
+ retrieval (RAG)
- raise the temperature
- a bigger vocabulary
= Update the index, not the model.

=== alignment | RLHF, DPO and reasoning training | 2
> First show good answers. Then show which of two answers people prefer. Then, for problems that can be checked, reward the right result.
@ Learning to cook. First you copy recipes (SFT). Then tasters say which of two dishes is better (preferences). Then you practise with an oven thermometer that tells you right or wrong (verifiable rewards).
## Three steps of classic RLHF

::flow SFT: imitate good answers > Reward model: learns from "A is better than B" > PPO: improve answers to score higher, but stay close to the SFT model

$$\max\ \mathbb E[r(y)]-\beta\,D_{KL}(\pi\,\|\,\pi_{SFT})$$

The KL term is a leash. Without it, the model finds silly text that fools the reward model.

## DPO: skip the reward model

Direct preference optimisation turns the same goal into a simple classification-style loss on pairs: raise the chosen answer's probability relative to the rejected one. No reward model, no RL loop: simpler and stabler. It works on a fixed set of pairs, while online RL can explore new answers.

## Reasoning models

Train with RL on tasks with **checkable** answers (maths, code that passes tests). **GRPO** samples a group of answers and rewards those above the group's average, so it needs no separate value network. The model learns to write long chains of thought, check itself and backtrack. More thinking tokens → better answers on hard problems, but more delay and cost.

## Others you may hear

**Constitutional AI / RLAIF**: an AI gives feedback using written principles. **KTO**: needs only thumbs up or down. **Distillation**: a small model learns from a large one's outputs.
!! **Reward hacking**: people prefer long, confident, agreeable answers, so models become wordy and **sycophantic**. Check for that.
!! "Aligned" means *behaves as trained*. It isn't proof of truth or safety.
%% **SFT: copy. DPO: compare. GRPO: check.**
Q: What is RLHF, and why is it needed?
A: Reinforcement learning from human feedback. A base model predicts text but doesn't aim to be helpful. After supervised tuning, people compare pairs of answers, a reward model learns their preferences, and RL adjusts the language model to score higher while staying near the original. It captures qualities that are easy to judge but hard to write down.
Q: DPO or PPO?
A: DPO trains directly on preference pairs with a stable loss: no reward model, less compute, easy to run. PPO is more complex but learns from its own fresh samples, so it can go beyond the dataset and suits verifiable rewards. I'd start with DPO unless I have a reliable reward signal and the resources for online RL.
? What does the KL penalty in RLHF prevent?
- Slow training
+ The model drifting far from the SFT model to exploit the reward model
- Tokens from being repeated
- The model forgetting its tokeniser and producing words outside the vocabulary
= It keeps answers natural while the reward pushes for improvement.
? GRPO is mainly used to
- compress large models into much smaller ones
+ train reasoning with rewards that can be checked
- retrieve documents
- tokenise text
= It compares a group of sampled answers and reinforces the better-than-average ones.

=== inference-optimisation | Making LLMs fast: KV cache, batching, quantisation | 2
> Don't recompute what you already know (KV cache), serve many users at once (batching), and use smaller numbers (quantisation).
@ A restaurant kitchen. Keep chopped onions ready (cache). Cook several orders together (batching). Use smaller pans when they're good enough (quantisation).
## Two phases

- **Prefill**: read the whole prompt at once. Limited by *compute*. Sets the **time to first token**.
- **Decode**: write one token at a time. Limited by *memory bandwidth*. Sets the **tokens per second**.

## KV cache

To write token 1,000, attention needs the keys and values of the 999 before it. They don't change, so store them. Without the cache, every step would redo all the earlier work.

$$\text{size}=2\times\text{layers}\times\text{KV heads}\times\text{head size}\times\text{tokens}\times\text{bytes}$$

**Worked example.** 32 layers, 32 heads, head size 128, 4,096 tokens, 2 bytes: $2\times32\times32\times128\times4096\times2\approx2.1$ GB **per user**. That, not the model, often limits how many users fit.

::sim llm-memory

## Shrinking the cache

**MQA**: all heads share one set of keys and values. **GQA**: small groups share: nearly the same quality, 4 to 8 times smaller. Sliding windows and quantised caches help as well.

## The rest

| Technique | Gain |
|---|---|
| **Continuous batching** | new requests join as soon as others finish; the GPU is never idle |
| **PagedAttention** (vLLM) | stores the cache in small pages, so little memory is wasted |
| **Prefix caching** | shared system prompt is computed once |
| **Speculative decoding** | a small model drafts several tokens, the large one checks them in one go: same output, about 2–3× faster |
| **Quantisation** | 16 → 8 → 4 bits: 2–4× less memory, a small loss in quality |
| **FlashAttention** | the same maths, arranged to suit GPU memory |

**Quantisation names**: GPTQ and AWQ (GPU), GGUF (llama.cpp, Ollama; runs on laptops), bitsandbytes (easy, for QLoRA).
!! Bigger batches raise total throughput but can slow each user. Agree on a latency target first.
!! 4-bit is usually fine for chat, but test maths, code and other languages before you trust it.
%% **Prefill reads, decode writes. Cache, batch, shrink.**
Q: What is a KV cache, and what is its cost?
A: During generation each new token attends to all earlier ones. Their keys and values don't change, so we store them and compute only those of the new token. Work per token drops from the whole sequence to one token. The cost is memory that grows with layers, sequence length and number of users, often several gigabytes each for long contexts.
Q: Your LLM service is too slow. What do you do?
A: Measure first: time to first token or speed of writing? For the first: shorten the prompt, cache the shared prefix, retrieve fewer chunks, reduce queueing. For the second: quantise, use a smaller or distilled model, speculative decoding, or a faster GPU. For many users: continuous batching with vLLM or similar. Stream the output so it feels faster, and route easy questions to a small model.
? Speculative decoding produces
- lower quality, faster
+ the same distribution as the large model, faster
- shorter answers
- the answers of the small model, only faster
= The large model verifies each drafted token and rejects those it wouldn't have sampled.
? Which phase is mainly limited by memory bandwidth?
- Tokenising
- Prefill
+ Decode
- Fine-tuning
= Writing one token at a time moves all the weights through memory for very little arithmetic.

=== moe-long-context | Mixture of experts and long contexts | 3
> A mixture of experts has many specialists but wakes only a few for each token, so it knows a lot and runs cheaply.
@ A hospital has 50 doctors, but you see two. The receptionist (router) decides which.
## Mixture of experts (MoE)

Replace the feed-forward layer with, say, 8 to 256 "experts" and a small **router**. For each token, only the top few run.

- **Total** parameters set the knowledge and the *memory* needed.
- **Active** parameters set the *speed*.

**Example.** Mixtral 8×7B: 8 experts per layer, 2 active. About 47 billion parameters in total, about 13 billion used per token.

**Trouble**: the router may send everything to one favourite expert. A **load-balancing loss** spreads the work. Fine-tuning and serving across GPUs are also harder.

## Long contexts

| Problem | Idea |
|---|---|
| $n^2$ attention | FlashAttention, sliding windows, sparse patterns |
| Cache size | GQA, compressed cache (multi-head latent attention) |
| Positions beyond training | RoPE scaling, YaRN |
| Lost in the middle | put key facts first or last; re-rank |
| Linear cost | state-space models (Mamba), hybrids |

## Long context or RAG?

A million tokens fit in some models, so why retrieve? Cost and delay for every call, weaker recall in the middle, no access control and no fresh data. Retrieval picks what matters; long context then reads it with care. Use both.
!! MoE doesn't save *memory*: all experts must be loaded. It saves *computation*.
!! "Supports 1M tokens" isn't the same as "uses 1M tokens well". Test with questions that need several facts from different places.
%% **MoE: many know, few work.**
Q: What is a mixture-of-experts model, and what are its trade-offs?
A: A transformer whose feed-forward layers are split into many experts, with a router choosing a few per token. You get the quality of a large model with the compute of a smaller one. The costs: all weights must sit in memory, routing can become unbalanced, training is less stable, and communication between GPUs grows.
Q: With million-token context windows, is RAG dead?
A: No. Sending everything with each question is slow and costly, accuracy often drops for facts in the middle, and most company data is larger than any window. RAG also gives citations, permissions and instant updates. Long context helps RAG: we can pass bigger and more coherent chunks.
? A MoE model has 16 experts per layer and activates 2 per token. Compared with a dense model of the same total size, each token uses
- the same compute
+ much less compute, but the same memory for weights
- less memory for weights, but the same compute
- more of both
= Only the chosen experts run, but all must be loaded.
? What does the router's load-balancing loss prevent?
- Overlong answers
+ A few experts receiving nearly all tokens
- Hallucination
- Vanishing gradients in the deepest layers
= Without it, popular experts improve faster, get chosen more, and the rest go to waste.

=== hallucination | Hallucination and how to reduce it | 1
> A language model is trained to sound likely, not to be right. Give it sources, let it say "I don't know", and check its claims.
@ A student in an oral exam who never admits not knowing. He answers smoothly, and sometimes he invents a book.
## Why it happens

- The goal is the *next likely token*, not the truth.
- The fact was rare, wrong or missing in training, or is newer.
- Training and tests reward guessing over admitting doubt.
- The prompt assumes something false: "Why did Einstein win *two* Nobel prizes?" (He won one.)
- The retrieved text was irrelevant or contradictory.

**Intrinsic**: contradicts the given source. **Extrinsic**: adds something the source doesn't say.

## What to do, cheapest first

1. **Prompt**: "Answer only from the text. If it isn't there, say so."
2. **Ground it**: RAG, with quotes or citations.
3. **Tools**: calculator, database, search. Don't make it remember what it can look up.
4. **Constrain**: schema, allowed values.
5. **Verify**: a second pass checks each claim against the source; sample several answers and see if they agree.
6. **Fine-tune** with examples of proper refusals.
7. **People** review where mistakes are costly.

## Measuring it

Split the answer into single claims and check each against the source: **faithfulness** = supported claims ÷ all claims. Use an entailment model or an LLM judge, checked against human labels.

**Worked example.** An answer with 5 claims, 4 of them supported by the passages: faithfulness 0.8.
!! Low temperature doesn't cure hallucination.
!! A model's stated confidence ("I'm 95% sure") is often poorly calibrated.
%% **Ground, permit "I don't know", check.**
Q: How do you reduce hallucinations in an LLM application?
A: Layer by layer. Give clear instructions and allow "I don't know". Ground answers with retrieval and require citations. Use tools for numbers and live data. Limit the output format. Then verify claims automatically against the sources, and block or flag unsupported ones. I'd track faithfulness on a test set and in production samples, and keep a person in the loop for high-stakes answers. It can be reduced, not removed.
Q: How would you check whether a chatbot's answer is correct?
A: Offline: a set of real questions with reference answers, scored by exact match where possible and otherwise by an LLM judge that I have checked against human ratings. For RAG, I score retrieval and faithfulness separately. Online: thumbs up/down, how often users rephrase or ask for a person, sampled human review, and automatic claim checks. Every bad answer goes into the test set.
? The best first step for a chatbot that invents company policies is to
- raise the temperature
- use a larger vocabulary
+ ground answers in retrieved policy documents and allow "I don't know"
- train the model for longer on general web text from many more sources
= It lacks facts, so give it the facts and permission to decline.
? An answer makes 10 claims, 7 supported by the source. Its faithfulness is
- 0.3
+ 0.7
- 1.0
- 7
= Supported claims divided by all claims.
