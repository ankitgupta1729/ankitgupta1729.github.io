# Deep learning
icon: brain-circuit
color: #9436a0
group: Machine learning
blurb: Neurons, backpropagation, optimisers, normalisation, recurrent networks and generative models.
why: Interviewers move from "what is a neuron?" to "your loss is NaN, what now?" within minutes. Know both the mechanism and the fix.

=== neurons-mlp | Neurons and layers | 1
> A neuron takes a weighted sum of its inputs, adds a bias and bends the result. Stack many, and the network can shape almost any function.
@ A committee. Each member weighs the evidence in their own way and gives an opinion. The next committee hears only those opinions. After a few rounds, simple hints have become a judgement.
$$a=g(w^\top x+b)$$

::fig neuron || Weights say how much each input matters. The bias sets how easily the neuron fires. The activation adds the bend.

A layer is this for many neurons at once: $a^{[l]}=g(W^{[l]}a^{[l-1]}+b^{[l]})$.

## Why the bend (activation) is essential

Without it, two layers collapse into one: $W_2(W_1x)=(W_2W_1)x$. A hundred linear layers are still one straight line.

## Counting parameters

Inputs 784 → 128 → 10. First layer: $784\times128+128=100{,}480$. Second: $128\times10+10=1{,}290$. Total: 101,770.

## Why depth?

One hidden layer that is wide enough can approximate any continuous function (the **universal approximation theorem**). Depth does it with far fewer neurons, by building up: edges → shapes → faces.

**Perceptron and XOR.** A single neuron draws one straight line. XOR needs two. A hidden layer with two neurons solves it, which is the classic argument for depth.

## Deep learning or classic ML?

Images, sound, text, lots of data: deep learning, because it learns its own features. Small or medium tables: gradient boosting usually wins with less effort.
!! Universal approximation says a good network *exists*. It doesn't say that training will find it, or that it will generalise.
!! Parameters don't depend on batch size or on the number of training rows.
%% **Weigh, add, bend, pass on.**
::play neural-network
Q: What is a multilayer perceptron?
A: A network of fully connected layers: input, one or more hidden layers and output. Each neuron applies weights, a bias and a non-linear activation. It is trained with backpropagation, and unlike a single perceptron it can solve problems that aren't linearly separable.
Q: Why has deep learning become so successful?
A: Three things came together: much more data, cheap parallel computing on GPUs, and better methods (ReLU, good initialisation, normalisation, residual connections, Adam, then transformers). Open software and pre-trained models made it usable for everyone.
? How many parameters does a dense layer with 20 inputs and 5 neurons have?
- 100
+ 105
- 25
- 120
= 20 × 5 weights plus 5 biases.
? Removing all activation functions from a 10-layer network gives
- a much stronger model that trains faster
+ a model no more powerful than one linear layer
- a decision tree
- a network that can't run
= A chain of linear maps is just one linear map.

=== backpropagation | Backpropagation | 1
> Run the network forwards to get the error, then walk backwards and use the chain rule to give each weight its share of the blame.
@ A cake tastes bad. The taster says "too sweet". The baker asks who added sugar; the icing maker used twice the recipe. The blame flows back, step by step, to the one knob that should change.
::flow Forward: compute the prediction > Loss: compare with the truth > Backward: chain rule from the last layer to the first > Update: move each weight against its gradient

::sim backprop

## A tiny example by hand

One neuron, $\hat y=wx$, loss $L=(\hat y-y)^2$. Let $w=2$, $x=3$, $y=9$.

1. Forward: $\hat y=6$, $L=9$.
2. Backward: $\frac{\partial L}{\partial\hat y}=2(6-9)=-6$ and $\frac{\partial\hat y}{\partial w}=x=3$. Multiply: $\frac{\partial L}{\partial w}=-18$.
3. Update with $\eta=0.01$: $w=2+0.18=2.18$. The new prediction is 6.54: closer to 9.

## Why it is fast

Nudging each of a million weights separately would need a million forward passes. Backpropagation gets all the gradients in one backward pass, costing about two to three times a forward pass, by reusing results from the layer above.

## In PyTorch

```py
for xb, yb in loader:
    pred = model(xb)
    loss = loss_fn(pred, yb)
    optimiser.zero_grad()   # clear the old gradients
    loss.backward()         # backpropagation
    optimiser.step()        # update the weights
```

**Autograd** records every operation in a graph during the forward pass, then walks it backwards.
!! Forgetting `zero_grad()` adds new gradients to old ones. Training goes wrong with no error message.
!! Backpropagation only *computes* gradients. The optimiser *uses* them. They are two different things.
%% **Forward to guess, backward to blame, step to fix.**
Q: Explain backpropagation in simple terms.
A: "We make a prediction and measure the error. Then we go backwards through the layers and ask of each weight: if you had been slightly bigger, would the error have grown or shrunk, and by how much? The chain rule answers that efficiently, because each layer reuses the answer of the layer after it. Then we nudge every weight the helpful way."
Q: What are vanishing and exploding gradients?
A: Going backwards multiplies many factors. If they are mostly below 1 (sigmoid's slope is at most 0.25), the product shrinks to nothing and early layers stop learning: vanishing. If they are mostly above 1, it blows up: exploding, seen as NaN or wild loss. Fixes for vanishing: ReLU-type activations, good initialisation, normalisation, residual connections, LSTM gates. For exploding: gradient clipping and a lower learning rate.
? With ŷ = wx, L = (ŷ − y)², w = 1, x = 2, y = 5, what is ∂L/∂w?
- −6
+ −12
- 12
- −3
= 2(2 − 5) × 2 = −12, so increasing w lowers the loss.
? What does `loss.backward()` do in PyTorch?
- Updates the weights by one step of the optimiser
+ Computes gradients and stores them on the parameters
- Resets the gradients
- Runs the model on the next batch
= The update happens in `optimiser.step()`.

=== activations | Activation functions | 1
> Use ReLU or a smooth cousin in hidden layers, sigmoid for yes/no outputs, softmax for one-of-many, and nothing for regression.
@ Different doors. ReLU: a one-way door, closed for negatives and wide open for positives. Sigmoid: a heavy door that never quite closes or opens.
::plot x=-5..5 y=-1.2..4 xl="input" yl="Output" | max(0,x) "ReLU" | 1/(1+exp(-x)) "sigmoid" | tanh(x) "tanh" | x/(1+exp(-1.702*x)) "GELU (approximate)" || Sigmoid and tanh flatten at both ends, where their slope is nearly zero.

| Function | Range | Use | Problem |
|---|---|---|---|
| Sigmoid | 0 to 1 | output for yes/no, gates | vanishing gradient, not centred |
| Tanh | −1 to 1 | RNN states | vanishing gradient |
| ReLU | 0 to ∞ | default for CNNs and MLPs | "dying" units |
| Leaky ReLU | −∞ to ∞ | when many ReLUs die | one more setting |
| GELU, SiLU | about −0.2 to ∞ | transformers | slightly slower |
| Softmax | 0 to 1, adds to 1 | output for one-of-many | not for multi-label |

## Why ReLU took over

Its slope is 1 for every positive input, so gradients pass through unchanged. It is very cheap. And it sets many units to zero, giving sparse signals.

## Dying ReLU

If a neuron's input is negative for every example, its output and gradient are both 0, and it may never recover. Usual cause: a learning rate that is too high. Try Leaky ReLU, He initialisation or a lower rate.

## Which output layer?

| Task | Output | Loss |
|---|---|---|
| Regression | linear | MSE or MAE |
| Yes/no | sigmoid | binary cross-entropy |
| One of many | softmax | categorical cross-entropy |
| Several at once | a sigmoid per label | binary cross-entropy per label |
!! A photo can contain a cat *and* a dog. Softmax forces one winner; use separate sigmoids.
%% Hidden: **ReLU**. Two classes: **sigmoid**. Many: **softmax**. Number: **nothing**.
::play activations
Q: Why don't we use sigmoid in hidden layers any more?
A: Its slope is at most 0.25 and nearly 0 at the ends, so gradients vanish in deep networks. Its output is always positive, which makes weight updates zig-zag. And it needs an exponential. ReLU avoids all three.
Q: Why is softmax the last step in a classifier?
A: It turns any set of scores into positive numbers that add to 1, so they can be read as probabilities over exclusive classes. It exaggerates the lead of the highest score, it is differentiable, and with cross-entropy its gradient is simply (probability − truth).
? You must tag photos with any number of labels from 50. The output layer should be
- softmax over 50
+ 50 independent sigmoids
- one linear unit
- ReLU over 50
= Labels aren't exclusive, so each needs its own yes/no probability.
? What is the largest slope of the sigmoid?
- 1
- 0.5
+ 0.25
- 0
= At x = 0: 0.5 × (1 − 0.5) = 0.25.

=== optimisers | Optimisers and learning-rate schedules | 1
> SGD follows the slope. Momentum remembers its direction. Adam also gives each weight its own step size.
@ Going downhill. SGD is a careful walker who re-decides at every step. Momentum is a heavy ball that rolls through small bumps. Adam is a ball whose wheels adapt to the ground.
| Optimiser | Idea |
|---|---|
| SGD | step against the mini-batch gradient |
| Momentum | keep a running average of gradients: $v\leftarrow\beta v+g$ |
| RMSProp | divide by a running average of squared gradients |
| **Adam** | momentum + RMSProp + bias correction |
| **AdamW** | Adam with weight decay done separately; the default for transformers |

$$m\leftarrow\beta_1m+(1-\beta_1)g,\quad v\leftarrow\beta_2v+(1-\beta_2)g^2,\quad w\leftarrow w-\eta\frac{\hat m}{\sqrt{\hat v}+\epsilon}$$

Usual values: $\beta_1=0.9$, $\beta_2=0.999$, $\epsilon=10^{-8}$, learning rate about 0.001 (much lower when fine-tuning: about 0.00002).

**Bias correction.** $m$ and $v$ start at 0, so early averages are too small. Divide by $1-\beta^t$ to correct. At step 1 with $\beta_1=0.9$, $m=0.1g$, and $0.1g/0.1=g$. ✓

## Schedules

- **Step decay**: divide by 10 every so often.
- **Cosine**: glide smoothly down to near zero.
- **Warm-up**: start tiny and rise over the first few hundred steps. Vital for transformers, as Adam's early estimates are unreliable.
- **Reduce on plateau**: lower it when validation loss stalls.

::plot x=0..100 y=0..1.05 xl="training progress (%)" yl="Learning rate (relative)" | x<8?x/8:0.5*(1+cos(PI*(x-8)/92)) "warm-up, then cosine" | x<33?1:x<66?0.3:0.09 "step decay" || Rise gently, travel fast, land softly.

## Adam or SGD?

Adam gets good results quickly with little tuning. Well-tuned SGD with momentum sometimes generalises slightly better, especially for CNNs on images.
!! L2 penalty and weight decay are the same for plain SGD, but not for Adam. That is why AdamW exists.
!! If you make the batch 4 times larger, you usually need a larger learning rate too.
%% **Adam = Momentum + RMSProp**: where to go + how big a step.
::play optimisers
Q: Explain how Adam works.
A: It keeps two running averages per weight: one of the gradients (direction) and one of the squared gradients (typical size). It corrects both for starting at zero, then steps by the first divided by the square root of the second. Weights with large or noisy gradients take smaller steps, and rarely updated ones take larger steps.
Q: Your training loss suddenly becomes NaN. What do you check?
A: Learning rate too high (try 10 times lower); exploding gradients (log their norm and clip); a log or division by zero (add a small epsilon, use loss functions that take logits); bad input (NaN or huge values in the batch); mixed-precision overflow (use loss scaling). I'd find the first step where it happens and inspect that batch.
? Which optimiser combines momentum with per-parameter step sizes?
- SGD
- RMSProp
+ Adam
- Newton's method
= Adam keeps running averages of both the gradient and its square.
? Learning-rate warm-up means
+ starting with a small rate and increasing it over the first steps
- heating the GPU before training
- starting with a large rate and decreasing it from the first step
- training on easy examples first
= It avoids large, badly aimed steps while the optimiser's statistics settle.

=== initialisation-normalisation | Initialisation, batch norm and layer norm | 2
> Good starting weights and normalised activations keep signals at a steady size, so deep networks can learn.
@ A whisper passed along 50 people fades away; a shout becomes a roar. Good initialisation makes each person repeat at the same volume. Normalisation resets the volume at every step.
## Why not start all weights at zero?

Every neuron in a layer would compute the same thing and receive the same gradient for ever. Random values **break the symmetry**. Biases can be zero.

| Scheme | Variance | For |
|---|---|---|
| Xavier (Glorot) | $\frac{2}{n_{in}+n_{out}}$ | tanh, sigmoid |
| He (Kaiming) | $\frac{2}{n_{in}}$ | ReLU: the 2 makes up for the half it zeroes |

## Batch normalisation

For each feature, subtract the batch mean and divide by the batch standard deviation. Then let the network rescale with learnable $\gamma$ and $\beta$:

$$\hat x=\frac{x-\mu_B}{\sqrt{\sigma_B^2+\epsilon}},\qquad y=\gamma\hat x+\beta$$

It allows higher learning rates, makes training less sensitive to initialisation, and regularises a little through batch noise.

**At test time** there may be only one example, so it uses running averages collected during training.

## Batch norm or layer norm?

::fig norms || Batch norm averages down a column (one feature, all examples). Layer norm averages along a row (one example, all features).

| | Batch norm | Layer norm |
|---|---|---|
| Averages over | the batch | the features of one example |
| Depends on batch size | yes; poor when tiny | no |
| Train and test differ | yes | no |
| Home | CNNs | transformers, RNNs |

**RMSNorm** drops the mean subtraction. It is cheaper, and common in recent language models.
!! Forgetting `model.eval()` leaves batch norm (and dropout) in training mode. Predictions then change with whatever else is in the batch.
%% **Batch norm: across people. Layer norm: within a person.**
Q: Why do transformers use layer norm rather than batch norm?
A: Sentences have different lengths and are padded, so batch statistics are messy. Batches can be small, and text generation handles one token at a time. Layer norm uses only the current example's features, so it behaves the same in training and use.
Q: How does batch norm behave differently at training and at inference?
A: In training it normalises with the current batch's mean and variance and updates running averages. At inference it uses those stored averages, so the output for one example doesn't depend on others. Mixing up the modes is a classic bug.
? If all weights in a layer start at the same value, then
- training is faster
+ all neurons in the layer stay identical
- the gradient explodes
- only the biases learn different features
= Equal weights get equal gradients, so symmetry is never broken.
? Which initialisation is designed for ReLU?
- Zero
- Xavier
+ He
- Identity
= He initialisation doubles the variance to make up for ReLU zeroing about half of the outputs.

=== dl-regularisation | Dropout, early stopping and other regularisers | 1
> Dropout switches off random neurons while training, so no neuron can rely on a particular friend.
@ A football coach who sends a random few players off at each practice. The team learns to cope without its star. On match day, everyone plays.
## Dropout

Each unit is dropped with probability $p$ (0.1 to 0.5). The survivors are scaled up by $\frac{1}{1-p}$ so that the expected total stays the same (**inverted dropout**). At test time nothing is dropped.

::fig dropout || Each training step uses a different thinned network. Testing uses the full one: like averaging many networks.

**Worked example.** A unit outputs 6 with $p=0.5$. In training it gives 0 half the time and 12 the other half. The average is 6, the same as at test time.

## The rest of the toolbox

- **More data, and augmentation**: flips, crops, noise, back-translation. Usually the strongest.
- **Weight decay**: keeps weights small.
- **Early stopping**: stop when validation loss hasn't improved for some epochs; keep the best weights.
- **Label smoothing**: aim for 0.9 instead of 1.0 on the right class, to curb over-confidence.
- **Smaller network**, or transfer learning.

## Terms people mix up

**Batch**: rows per update. **Iteration**: one update. **Epoch**: one pass through all rows.
!! Validation loss lower than training loss isn't always a bug: dropout and augmentation make training harder, and training loss is averaged *during* the epoch.
!! Using a lot of dropout together with batch norm often makes things worse.
%% **Dropout: train with some players missing, play with the full team.**
Q: How does dropout prevent overfitting?
A: It stops neurons from relying on particular others, so each must learn something useful alone. Another view: every step trains a different sub-network that shares weights, and testing approximates the average of them all, like bagging.
Q: Training loss falls, but validation loss starts to rise after epoch 8. What do you do?
A: That is overfitting. Restore the weights from epoch 8 (early stopping). Then add data or augmentation, raise dropout or weight decay, shrink the model or start from a pre-trained one. I'd also check that the validation set comes from the same distribution.
? With inverted dropout at p = 0.2, kept units are multiplied during training by
- 0.2
- 0.8
+ 1.25
- 5
= 1 / (1 − 0.2) = 1.25, which keeps the expected value the same.
? When is dropout active?
+ During training only
- During testing only
- During both
- Only in the first epoch
= At test time the full network is used.

=== losses | Loss functions | 2
> The loss tells the network what "wrong" means. Choose it to match the task and the cost of mistakes.
@ A coach's scoring system shapes how players practise. Reward only goals, and nobody defends.
| Task | Loss | Note |
|---|---|---|
| Regression | MSE | predicts the mean; chases outliers |
| Regression, outliers | MAE, Huber | robust |
| Yes/no | binary cross-entropy | $-[y\ln p+(1-y)\ln(1-p)]$ |
| One of many | categorical cross-entropy | $-\ln p_{\text{correct}}$ |
| Rare positives | focal loss | plays down easy examples |
| Segmentation | Dice, IoU loss | good with small objects |
| Similarity | contrastive, triplet, InfoNCE | faces, embeddings |
| Match a distribution | KL divergence | distillation, VAEs |
| Margins | hinge | SVMs |

## Triplet loss

$$\max(0,\ d(a,p)-d(a,n)+m)$$

Pull the anchor $a$ towards a positive $p$ (same person) and push it from a negative $n$ (someone else), until the gap is at least the margin $m$. Most random triplets are already easy, so use **hard negatives**.

## Work with logits

Computing softmax and then log can overflow or give $\log0$. Libraries combine the two steps using the **log-sum-exp** trick. In PyTorch, `CrossEntropyLoss` expects **raw logits**. Adding your own softmax first is a common silent bug.

**Worked example.** Three classes, the model gives (0.7, 0.2, 0.1). If class 1 is right: $-\ln0.7=0.36$. If class 3 is right: $-\ln0.1=2.30$. A random guess over 3 classes gives $\ln3=1.10$: a handy check on the loss at the very start of training.
!! At step 0, the loss should be about $\ln(\text{number of classes})$. For 10 classes, 2.3. If it's far off, look for a bug.
%% **Start at ln(K).** If you don't, something is wrong.
Q: How do you decide which loss function to use?
A: From the output type first (number, one-of-many, many labels), then from the cost of errors and the data's quirks (outliers, imbalance). I prefer a loss that is close to the business metric yet still differentiable, and I track the real metric separately.
Q: What is a contrastive loss?
A: One that learns an embedding by comparison: similar pairs should be close, different ones far apart. InfoNCE treats it as classification: among one true partner and many negatives in the batch, pick the partner, with a temperature that controls how sharp the choice is. It is behind SimCLR, CLIP and most text-embedding models.
? A 10-class classifier starts training with a loss of 2.3. This is
+ expected
- too high; there is a bug
- too low; there is leakage
- impossible
= ln(10) ≈ 2.303 is the loss of an even guess.
? In PyTorch, what should you pass to `CrossEntropyLoss`?
- Softmax probabilities
+ Raw logits
- The class with the highest score
- One-hot predictions
= It applies log-softmax itself. Doing it twice weakens the gradients.

=== rnn-lstm | RNNs, LSTMs and GRUs | 1
> An RNN reads one step at a time and carries a memory. An LSTM adds gates that decide what to forget, what to store and what to say.
@ Reading a novel with a notebook. An RNN rewrites its single page at every sentence, so early chapters fade. An LSTM has a second page that it edits with care: cross out, add, consult.
$$h_t=\tanh(W_hh_{t-1}+W_xx_t+b)$$

The same weights are used at every step. Training unrolls the loop: **backpropagation through time**. Because the same matrix is multiplied again and again, gradients vanish or explode over long sequences.

## Inside an LSTM

::fig lstm || The cell state runs along the top with only small edits, so gradients survive.

| Gate | Question | Formula |
|---|---|---|
| Forget | what to erase? | $f_t=\sigma(W_f[h_{t-1},x_t])$ |
| Input | what to store? | $i_t=\sigma(W_i[h_{t-1},x_t])$ |
| Output | what to reveal? | $o_t=\sigma(W_o[h_{t-1},x_t])$ |

$$c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t,\qquad h_t=o_t\odot\tanh(c_t)$$

The secret is the **plus sign**. The cell state is updated by adding, not by multiplying through a matrix, so gradients can flow a long way.

**GRU**: two gates (update and reset), no separate cell, fewer parameters, often just as good.

## Shapes of tasks

| Shape | Example |
|---|---|
| Many to one | sentiment of a review |
| One to many | caption for an image |
| Many to many, aligned | a tag per word |
| Many to many, unaligned | translation (encoder–decoder) |

**Bidirectional** RNNs read both ways. Good for tagging, impossible for live prediction.

## Why transformers replaced them

RNNs can't be computed in parallel over time, and still struggle with very long contexts. They remain useful for small streaming devices.
!! LSTMs *reduce* vanishing gradients; they don't remove them. Exploding gradients still need clipping.
%% **F-I-O**: Forget, Input, Output. And the **+** keeps memory alive.
Q: How does an LSTM solve the vanishing gradient problem?
A: Its cell state is changed by addition: old state times the forget gate, plus new content. When the forget gate is near 1, the gradient passes back almost unchanged through many steps, instead of being multiplied by the same weight matrix and a small tanh slope each time. The gates learn when to keep and when to drop.
Q: LSTM or GRU?
A: A GRU has two gates rather than three and no separate cell state, so about a quarter fewer parameters: faster, and good for smaller data. An LSTM may do better on long sequences with plenty of data. In practice, try both; differences are usually small.
? Which part of an LSTM decides what to remove from the cell state?
+ Forget gate
- Input gate
- Output gate
- Softmax
= Its output, between 0 and 1, multiplies the old cell state.
? The main reason RNN training can't be fully parallel is that
- the weights are shared between all the time steps
+ each step needs the previous step's hidden state
- they use tanh
- sequences are short
= Step 100 has to wait for step 99.

=== autoencoders-vae | Autoencoders and VAEs | 2
> An autoencoder squeezes data through a narrow gap and rebuilds it. A VAE makes that gap smooth, so you can sample new data from it.
@ Describe a painting over the phone in ten words, so that a friend can redraw it. You learn which ten words matter. That short description is the **latent code**.
::flow Input: 784 pixels > Encoder > Code: 16 numbers > Decoder > Output: 784 pixels || Trained to make the output match the input. No labels needed.

**Uses:** denoising, anomaly detection (odd inputs rebuild badly), compression, pre-training. With linear layers and squared error, an autoencoder learns the same subspace as PCA.

## Why a plain one can't generate

Its codes are scattered with gaps in between. Pick a random code, and you may land in a gap: the output is rubbish.

## The variational autoencoder

The encoder outputs a small cloud, a mean $\mu$ and a standard deviation $\sigma$, instead of a point. The loss has two parts:

$$L=\underbrace{\text{reconstruction error}}_{\text{look right}}+\underbrace{D_{KL}\big(N(\mu,\sigma^2)\,\|\,N(0,1)\big)}_{\text{keep the clouds together}}$$

The KL term pulls all clouds towards the origin, so the space is filled without gaps. Now a random code gives something sensible, and moving between two codes morphs smoothly.

## The reparameterisation trick

You can't backpropagate through "draw a random number". So write $z=\mu+\sigma\cdot\epsilon$ with $\epsilon\sim N(0,1)$. The randomness sits outside, and gradients flow through $\mu$ and $\sigma$.

A related older idea is the **Boltzmann machine**: a network of on/off units that learns a probability distribution over data. Restricted Boltzmann machines were once used to pre-train deep networks and for recommendations.
!! VAE images are often blurry, because averaging over possible outputs smooths out detail.
!! If the KL term is too strong, the decoder ignores the code (**posterior collapse**). Increase its weight gradually.
%% **AE: a point. VAE: a cloud you can sample from.**
::play vae
Q: What is the difference between an autoencoder and a variational autoencoder?
A: An autoencoder maps each input to a point and only learns to reconstruct. A VAE maps it to a distribution and adds a KL term that keeps the latent space smooth and close to a standard normal. So a VAE can generate new samples by decoding random codes, while a plain autoencoder can't do so reliably.
Q: How would you use an autoencoder to find defective parts?
A: Train it only on images of good parts. It learns to rebuild them well. A defective part has features it never learned, so its reconstruction error is high. Choose the threshold from errors on held-out good parts, and use the error map to show where the defect is.
? The KL term in a VAE's loss
- sharpens the images
+ keeps the latent space close to a standard normal
- replaces the reconstruction loss at the end
- trains the discriminator
= That makes random sampling from N(0, 1) land in regions the decoder understands.
? An autoencoder trained only on normal heartbeats is shown an abnormal one. You expect
- a low reconstruction error
+ a high reconstruction error
- a class label
- no output
= It has never learned to rebuild such patterns.

=== gans | Generative adversarial networks | 2
> Two networks play a game. The generator makes fakes, the discriminator tries to spot them, and both improve.
@ A forger and a detective. The better the detective gets, the better the forger has to be. In the end the fakes are so good that the detective can only guess.
::flow Random noise > Generator: makes a fake > Discriminator: real or fake? > Feedback: gradients teach both

$$\min_G\max_D\ \mathbb E[\log D(x)]+\mathbb E[\log(1-D(G(z)))]$$

At the perfect balance the fakes match the real data and $D$ outputs 0.5 everywhere.

**One training step.** (1) Show $D$ real images with label 1 and fakes with label 0; update $D$. (2) Make fresh fakes, tell $D$ they are real, and update only $G$. In practice $G$ maximises $\log D(G(z))$, because the original form gives tiny gradients early on.

## What goes wrong

| Problem | Sign | Try |
|---|---|---|
| Mode collapse | always the same few outputs | Wasserstein loss, minibatch discrimination |
| $D$ too strong | generator stops learning | train $D$ less, label smoothing, gradient penalty |
| Never settles | losses swing | different learning rates, spectral normalisation |

## The family

- **DCGAN**: convolutional layers, batch norm.
- **Conditional GAN**: "draw me a 7".
- **WGAN-GP**: earth mover's distance with a gradient penalty; a loss that tracks quality.
- **Pix2Pix**: paired images (sketch → photo), with a U-Net generator.
- **CycleGAN**: unpaired (horse ↔ zebra). **Cycle consistency**: there and back again must return the original.
- **Progressive GAN, StyleGAN**: high-resolution faces.

## Scoring

**FID** compares feature statistics of real and generated images; lower is better. **Inception score** rewards clear and varied images; higher is better.
!! GAN losses don't tell you when to stop. Look at samples and FID.
!! Deepfakes: always consider consent, disclosure and the law before you generate or swap faces.
%% **Forger against detective.** Balance = 0.5.
::play gan-playground, gan-images
Q: What is mode collapse, and how do you reduce it?
A: The generator finds a few outputs that fool the discriminator and produces only those, so variety disappears. Remedies: Wasserstein loss with gradient penalty, minibatch discrimination (the discriminator sees whether a batch is too alike), unrolled updates, conditioning on classes, or switching to a diffusion model.
Q: How do GANs compare with VAEs and diffusion models?
A: GANs make sharp images in a single pass, but are hard to train and may miss variety. VAEs train stably and give a useful latent space, but look blurry. Diffusion models train stably with high quality and variety, but need many steps, so they are slower, though distillation has cut that a lot.
? When a GAN reaches its ideal balance, the discriminator's output for any image is
- 0
- 1
+ 0.5
- undefined
= Real and fake look the same, so it can only guess.
? Which model translates between two image styles without paired examples?
- Pix2Pix
+ CycleGAN
- DCGAN
- U-Net
= Cycle consistency replaces the need for matched pairs.

=== diffusion | Diffusion models | 2
> Add noise to an image step by step until nothing is left. Train a network to undo one step. Then start from pure noise and undo them all.
@ A sculptor says the statue is already in the marble: you just remove what isn't statue. A diffusion model starts with a block of noise and removes, a little at a time, whatever doesn't look like a picture.
::flow Clean image > Add a little noise: a fixed recipe, no learning > Pure noise: after about 1,000 steps > Learned denoiser: predicts the noise > New image: after 20 to 50 steps

## Training, in one line

$$L=\mathbb E\,\big\|\epsilon-\epsilon_\theta(x_t,t)\big\|^2$$

Take an image, choose a random step $t$, mix in known noise $\epsilon$, and ask the network to guess that noise. It is just mean squared error.

You can jump to any step directly: $x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\epsilon$.

## How a prompt steers it

A text encoder turns the prompt into vectors, and **cross-attention** lets each image region look at the words. **Classifier-free guidance** makes two predictions, with and without the prompt, and exaggerates the difference:

$$\hat\epsilon=\epsilon_{\text{none}}+w(\epsilon_{\text{prompt}}-\epsilon_{\text{none}})$$

Higher $w$: closer to the prompt, less variety.

## Latent diffusion

Working on 512×512×3 pixels is heavy. A VAE first shrinks the image to a 64×64×4 code: 48 times fewer numbers. Diffusion runs there, and the decoder paints the result. This is how Stable Diffusion works. The denoiser was a U-Net in early versions; many recent models use a transformer (DiT).

**Flow matching** is a close relative that learns straighter paths from noise to data, so fewer steps are needed.
!! The forward process learns nothing. Only the denoiser is trained.
%% **Destroy by recipe, rebuild by learning.**
::play image-generator
Q: Why have diffusion models largely replaced GANs for image generation?
A: Training is stable, since the loss is plain regression with no opponent. They cover the full variety of the data rather than collapsing. And they are easy to steer with text, masks or sketches. The cost is speed, eased by better samplers, distillation and working in latent space.
Q: What does the guidance scale do?
A: It controls how strongly the prompt pushes the denoising. Low values give varied images that may ignore the prompt. High values follow it closely, but reduce variety and can produce over-saturated pictures. Values around 5 to 8 are common in classic Stable Diffusion models.
? What does the network in a standard diffusion model learn to predict?
- The class of the image
+ The noise that was added
- The next image in a video
- Whether the image is real
= Knowing the noise, you can subtract a little of it at each step.
? Latent diffusion is faster mainly because
- it uses no noise
- it skips the text encoder after the first few steps
+ it works on a small compressed version of the image
- it uses a discriminator
= The heavy denoising runs on a code with far fewer numbers.

=== frameworks-training | PyTorch, TensorFlow and debugging training | 1
> A framework gives you tensors, automatic gradients and fast hardware. Debug by making the problem small enough to see.
@ When a string of fairy lights goes dark, you don't stare at all 200 bulbs. You test one short piece at a time.
A **tensor** is a grid of numbers with any number of dimensions: scalar, vector, matrix and beyond. A batch of 32 colour images is a 4-D tensor: 32 × 3 × 224 × 224.

A **computational graph** records which operation made what, so gradients can be worked out backwards.

| | PyTorch | TensorFlow / Keras |
|---|---|---|
| Style | runs line by line | Keras is high-level; `tf.function` compiles |
| Known for | research and LLMs | mobile and existing production systems |
| Speed-up | `torch.compile` | XLA |

## The debugging ladder

1. **Look at the data** after all processing. Are labels right? Is the image upside down?
2. **Check the starting loss** is about $\ln K$.
3. **Overfit one batch**. If ten examples can't reach a loss near 0, there is a bug.
4. **Turn off** augmentation, dropout and schedules. Add them back one at a time.
5. **Find the learning rate** with a sweep.
6. **Watch curves**: training and validation loss, gradient norm, learning rate (TensorBoard, Weights & Biases).

## Too little memory?

Smaller batch with **gradient accumulation** (add up gradients over 4 small batches, then step), **mixed precision** (16-bit), **gradient checkpointing** (recompute instead of store), or load data in pieces with memory mapping.
!! `model.train()` and `model.eval()` switch dropout and batch norm. `torch.no_grad()` only stops recording gradients. For evaluation you need both.
!! Shuffling the features but not the labels gives a model that learns nothing, with no error message.
%% **If it can't memorise ten examples, it can't learn a million.**
Q: Your network isn't learning. What do you do?
A: Follow the ladder: check inputs and labels by eye, check the first loss is about $\ln K$, and try to overfit a single batch with regularisation off. If that fails, look for a bug: wrong loss (softmax twice), frozen layers, missing `zero_grad`, labels out of order, or a learning rate off by 10 or 100. If it succeeds, the code works, and the issue is data, capacity or tuning.
Q: You have 4 GB of RAM and a 10 GB dataset. How do you train?
A: Never load it all. Stream it: a data loader that reads batches from disk, a memory-mapped array, or chunked reading in pandas. For classic models, use `partial_fit` (SGD classifier, mini-batch k-means), or LightGBM, which bins the data. Smaller types (float32, categories) and column formats such as Parquet help too.
Q: What is a tensor, and how does it differ from a NumPy array?
A: Both are n-dimensional grids of numbers. A framework tensor can also live on a GPU and remember how it was made, so gradients can be computed automatically.
? The best first test of a new training script is to
- train on all the data for 100 epochs
+ check that it can overfit a handful of examples
- tune the hyperparameters
- add dropout
= If it can't memorise ten examples, there is a bug, and no amount of data will help.
? Gradient accumulation over 4 batches of 8 mimics a batch size of
- 8
- 12
+ 32
- 2
= Gradients are summed over four small batches before one update.

=== distributed-training | GPUs and distributed training | 3
> Data parallelism copies the model and splits the data. Model parallelism splits the model itself. Big models use both.
@ Marking 1,000 exams. Data parallel: ten teachers, each with the full answer key and 100 papers. Model parallel: teacher 1 marks question 1 on every paper, teacher 2 marks question 2.
| Method | Split | When |
|---|---|---|
| Data parallel (DDP) | the batch; average the gradients | the model fits on one GPU |
| Sharded (FSDP, ZeRO) | weights, gradients and optimiser states | the model doesn't fit |
| Tensor parallel | the matrices inside a layer | very wide layers |
| Pipeline parallel | groups of layers | very deep models |

## How gradients are shared

**All-reduce**: every GPU ends with the average gradient. A ring arrangement keeps the traffic per GPU steady, however many there are.

**Synchronous**: everyone waits, clean maths, slowed by the slowest worker. **Asynchronous** (parameter server): no waiting, but some gradients are out of date.

## Number formats

| Format | Bytes | Note |
|---|---|---|
| float32 | 4 | full precision |
| float16 | 2 | small range: needs loss scaling |
| bfloat16 | 2 | same range as float32, less precision; popular for training |
| int8, int4 | 1, ½ | mostly for inference |

**Worked example.** A 7-billion-parameter model in bfloat16 needs 14 GB for the weights alone. Full training with Adam in 32-bit needs roughly 16 bytes per parameter (weights 4, gradients 4, two Adam averages 8): about 112 GB, before activations.

## Why GPUs?

Neural networks are mostly matrix multiplications: thousands of small, identical sums that can run at once. A CPU has a few clever cores; a GPU has thousands of simple ones. **TPUs** are chips built for this work alone. The usual bottleneck is memory bandwidth, not arithmetic.

`CUDA` is NVIDIA's software layer. Check it with `nvidia-smi`, and in PyTorch with `torch.cuda.is_available()`.
!! GPU at 30%? The data loader is often the culprit. Use more workers, prefetching and faster storage.
!! Doubling the GPUs rarely halves the time. Communication grows as you add more.
%% **Copy the model, split the data. Too big? Split the model.**
Q: Your model fits on one GPU, but training takes a week. What do you do?
A: Profile first: fix data loading, use mixed precision and a compiled model. Then use distributed data parallel on several GPUs, scale the learning rate with the total batch size and add warm-up. Check that the final quality holds, since very large batches can generalise slightly worse.
Q: What is ZeRO or FSDP?
A: In plain data parallelism, every GPU stores a full copy of weights, gradients and optimiser states. Sharding gives each GPU only a slice and gathers what is needed for each layer just in time. Memory per GPU falls almost in proportion to the number of GPUs, at the price of more communication.
? In data-parallel training, what is exchanged between GPUs at each step?
- The training images
+ The gradients
- The loss values only
- The test set
= Each GPU works on its own slice of data, then all average their gradients so that the copies stay identical.
? Roughly how much memory do the weights of a 13-billion-parameter model take in 16-bit?
- 13 GB
+ 26 GB
- 52 GB
- 104 GB
= Two bytes per parameter: 13 × 2 = 26 GB.
