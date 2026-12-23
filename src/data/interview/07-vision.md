# Computer vision
icon: scan-eye
color: #bd2f73
group: Machine learning
blurb: From pixels and filters to CNNs, detection, segmentation, faces and vision transformers.
why: Expect output-size arithmetic, the story of CNN architectures, IoU and mAP, and "how would you deploy this on a camera?"

=== images-filters | Images, colour and filters | 1
> An image is a grid of numbers. A filter slides a small window over it and replaces each pixel with a weighted sum of its neighbours.
@ Squint, and the world blurs: each spot in your eye averages its surroundings. That's a filter.
A grey image is a table of values from 0 (black) to 255 (white). A colour image has three: red, green and blue. OpenCV loads them as **BGR**, a famous trap.

**HSV** splits colour (hue) from brightness (value), so "find the orange ball" works in sun and shade. **LAB** matches how people see differences.

## Common filters

| Filter | Does | Good for |
|---|---|---|
| Box (mean) | plain average | quick blur |
| Gaussian | average weighted towards the centre | natural blur, before edge detection |
| Median | middle value | **salt-and-pepper** noise; keeps edges |
| Bilateral | averages only similar neighbours | smooth skin, keep edges |
| Laplacian | second derivative | fine edges, sharpening |

**Unsharp masking**: original + amount × (original − blurred). Yes, blurring helps to sharpen.

**Padding** decides what happens at the border: zeros, repeat the edge, or mirror.

## Brightness and contrast

- **Histogram equalisation** spreads out crowded grey levels. **CLAHE** does it tile by tile with a limit, so noise isn't blown up.
- **Gamma**: $s=r^\gamma$ on a 0–1 scale. $\gamma<1$ brightens dark areas. **Log transform** does so more strongly.

## Arithmetic on images

Subtract two frames to see motion. Blend with $\alpha A+(1-\alpha)B$. Use AND with a mask to cut out a region.
!! Pixel values are `uint8`: 200 + 100 wraps round to 44 in NumPy. `cv2.add` stops at 255 instead.
!! Deep-learning "convolution" doesn't flip the kernel, so strictly it is cross-correlation. For symmetric kernels it makes no difference.
%% **Mean blurs, median cleans, Laplacian sharpens.**
::play image-filters, convolution
Q: Which filter removes salt-and-pepper noise, and why?
A: The median filter. Those noisy pixels are extreme (0 or 255), so they never end up in the middle of the sorted neighbourhood and vanish. A mean filter would smear them into grey blobs and blur the edges too.
Q: How would you check whether two images are the same?
A: It depends on "same". Identical files: compare a hash such as SHA-256. Same picture, resized or re-compressed: a **perceptual hash**, comparing Hamming distance, or SSIM after aligning them. Same scene from another angle: match local features (ORB, SIFT). Same content or person: compare embeddings from a CNN or CLIP with cosine similarity and a tuned threshold.
? You want to detect a green object under changing light. Which colour space helps most?
- RGB
- BGR
+ HSV
- Greyscale
= Hue stays fairly steady while the value channel absorbs changes in brightness.
? What does `np.uint8(200) + np.uint8(100)` give in an array?
- 300
- 255
+ 44
- an error
= Eight bits hold 0–255, so 300 wraps round: 300 − 256 = 44.

=== edges-morphology | Edges, thresholds and shapes | 2
> Edges are places where brightness changes fast. Thresholding turns a picture into black and white. Morphology then tidies the shapes.
@ Tracing a photo. First you find the outlines (edges), then colour in the object (threshold), then rub out specks and close small gaps (morphology).
## Edge detection

**Sobel** estimates the slope in x and y. The strength is $\sqrt{G_x^2+G_y^2}$ and the direction $\arctan(G_y/G_x)$.

**Canny** is the classic recipe:

::flow Blur: Gaussian, to remove noise > Gradients: Sobel > Thin: keep only the local peaks > Two thresholds: strong, weak, none > Link: keep weak edges that touch strong ones

## Thresholding

- **Global**: one cut-off.
- **Otsu**: finds the cut that best separates two peaks of the histogram.
- **Adaptive**: a cut-off per neighbourhood, for uneven light such as a photographed page.

## Morphology (on black-and-white images)

| Operation | Effect | Use |
|---|---|---|
| Erosion | shrinks white | remove specks |
| Dilation | grows white | fill thin gaps |
| Opening | erode, then dilate | remove specks, keep size |
| Closing | dilate, then erode | fill holes, keep size |

Then label **connected components** and measure area, perimeter, centroid and bounding box: how to count cells or coins.

## Classic features

- **SIFT / ORB**: distinctive corners that survive rotation and scale. Match them to stitch panoramas.
- **HOG**: histograms of edge directions in small cells. With an SVM it was the standard pedestrian detector.
- **Watershed / k-means / GrabCut**: classic segmentation.
- **Optical flow**: how each pixel moves between frames. Lucas–Kanade tracks a few points; Farnebäck tracks all.
!! Opening and closing are not the same. **O**pening gets rid of small **o**bjects. **C**losing fills small **c**avities.
!! Classic methods still win when light and camera are controlled and data is scarce, as on a factory line.
%% **Erode eats, dilate grows. Open = eat then grow. Close = grow then eat.**
::play image-filters
Q: Explain the Canny edge detector.
A: Smooth with a Gaussian, compute gradients, keep only pixels that are peaks across the edge (so lines are one pixel wide), then use two thresholds: strong edges are kept, weak ones only if connected to a strong one. This link step, hysteresis, gives continuous edges without much noise.
Q: How would you count overlapping coins in an image?
A: Blur, threshold with Otsu, and clean with opening. Then compute the distance transform: coin centres are peaks. Use those as seeds for a watershed, which separates touching coins, and count the regions. If light or background varies a lot, move to a small instance-segmentation model.
? White specks of noise surround a white object on black. Which operation removes them and keeps the object's size?
+ Opening
- Closing
- Dilation
- Histogram equalisation
= Erosion deletes the specks, then dilation restores the object.
? Why does Canny use two thresholds?
- To detect two colours
- To run faster, by checking only half of the pixels
+ To keep weak edges only when they connect to strong ones
- To find corners
= This hysteresis step gives unbroken edges with less noise.

=== cnn-basics | Convolutional networks | 1
> A CNN slides small learned filters over the image. Weight sharing makes it cheap, and stacking makes it see larger and larger patterns.
@ Searching a photo with a magnifying glass that recognises one thing, say a corner. You use the same glass everywhere. The next person looks at your map of corners and finds windows. The next finds houses.
## Three layers

1. **Convolution**: filters produce **feature maps**. The filters are learned.
2. **Activation**: ReLU.
3. **Pooling**: keep the largest (or average) value in each small patch. Smaller maps, and small shifts matter less.

Then flatten or average, and classify with dense layers.

## Output size: learn this formula

$$\text{out}=\left\lfloor\frac{n+2p-k}{s}\right\rfloor+1$$

$n$ input size, $k$ kernel, $p$ padding, $s$ stride.

::sim convsize

**Worked example.** 224×224 input, 7×7 kernel, stride 2, padding 3: $\lfloor(224+6-7)/2\rfloor+1=112$.

## Counting parameters

$(k\times k\times c_{in}+1)\times c_{out}$. A 3×3 layer from 64 to 128 channels: $(9\times64+1)\times128=73{,}856$. The image size does not matter.

Compare: one dense layer from a 224×224×3 image to 1,000 neurons needs 150 million weights.

## Why CNNs suit images

- **Local**: nearby pixels belong together.
- **Shared weights**: a cat is a cat in any corner. Move the input and the feature map moves too (**equivariance**).
- **Hierarchy**: edges → textures → parts → objects.

**Receptive field**: how much of the input one unit can see. Two 3×3 layers see 5×5; three see 7×7, with fewer weights than a single 7×7.

**1×1 convolution**: mixes channels at each pixel. A cheap way to change the number of channels.
!! Pooling has no weights to learn.
!! CNNs aren't naturally robust to rotation or size. Augmentation teaches that.
%% **(n + 2p − k) / s + 1.** Padding on both sides, kernel off, stride below.
::play convolution, digit-recogniser
Q: Why use convolutions rather than fully connected layers for images?
A: A dense layer would need a separate weight for each pixel and ignores which pixels are neighbours. A convolution looks at local patches and reuses the same few weights everywhere, so it needs far fewer parameters, less data, and finds a pattern wherever it appears.
Q: What does pooling do, and can you do without it?
A: It shrinks feature maps, which saves computation, widens the receptive field and makes small shifts matter less. Many modern networks use convolutions with stride 2 instead, and global average pooling at the end.
? Input 32×32, kernel 5×5, no padding, stride 1. The output is
+ 28×28
- 27×27
- 30×30
- 32×32
= (32 − 5)/1 + 1 = 28.
? How many weights (ignoring biases) does a 3×3 convolution from 3 to 16 channels have?
- 144
- 48
+ 432
- 9
= 3 × 3 × 3 × 16 = 432.

=== cnn-architectures | The famous CNN architectures | 2
> Each milestone solved one problem: AlexNet showed it works, VGG went deeper with small filters, Inception went wider, ResNet made very deep networks trainable, MobileNet made them light.
@ Building towers. VGG stacked identical bricks until it wobbled. ResNet added lifts (skip connections), so messages can go straight from top to bottom.
| Year | Network | Key idea |
|---|---|---|
| 1998 | LeNet-5 | convolution + pooling for digits |
| 2012 | AlexNet | ReLU, dropout, GPUs; won ImageNet by a wide margin |
| 2014 | VGG-16 | only 3×3 filters; simple; 138 million weights |
| 2014 | GoogLeNet | Inception: 1×1, 3×3, 5×5 side by side |
| 2015 | **ResNet** | skip connections; 152 layers |
| 2017 | DenseNet | each layer sees all earlier ones |
| 2017 | MobileNet | depthwise separable convolutions |
| 2019 | EfficientNet | scale depth, width and resolution together |
| 2022 | ConvNeXt | a CNN updated with ideas from transformers |

## The residual block

::fig resblock || The layers learn only the change F(x). The input takes a shortcut.

$$y=F(x)+x$$

Before ResNet, a 56-layer network had *higher training error* than a 20-layer one: not overfitting, just hard to optimise. With the shortcut, a block that isn't needed can learn $F(x)=0$ and do nothing. Gradients also flow straight through the "+".

## Depthwise separable convolution

Do the job in two cheap steps: one filter per channel, then 1×1 to mix. The cost falls to $\frac1{c_{out}}+\frac1{k^2}$ of a normal one: for 3×3 and many channels, 8 to 9 times cheaper.

**Worked example.** 3×3, 64 → 128 channels. Normal: $9\times64\times128=73{,}728$ weights. Separable: $9\times64+64\times128=8{,}768$.
!! ResNet solved the **degradation** problem (training error rising with depth). Vanishing gradients had been largely handled by batch norm.
%% **VGG: deeper. Inception: wider. ResNet: shortcuts. MobileNet: lighter.**
Q: Why do skip connections help?
A: They let a block learn a small correction to its input rather than the whole mapping; doing nothing is easy ($F=0$). In the backward pass, the gradient has a direct path through the addition, so early layers still get a clear signal. That made networks of 100+ layers trainable, and the same trick is in every transformer.
Q: What is the point of a 1×1 convolution?
A: It is a small dense layer applied to the channels at each pixel. It cuts channels before an expensive 3×3 (the bottleneck in ResNet-50 and Inception), or raises them after, and adds a non-linearity, without looking at neighbours.
? What does a residual block compute?
- F(x) × x
+ F(x) + x
- F(x) − x
- max(F(x), x)
= The input is added back to the output of the layers.
? Which network was designed for phones with depthwise separable convolutions?
- VGG
- AlexNet
+ MobileNet
- LeNet
= It splits filtering and mixing to save most of the computation.

=== transfer-augmentation | Transfer learning and augmentation | 1
> Don't start from zero. Take a network that already knows how to see, and teach it your task with a few examples.
@ A trained chef learns a new cuisine in weeks. Knife skills carry over; only the recipes are new.
## How much to retrain?

| Your data | Similar to the original? | Do this |
|---|---|---|
| Small | yes | freeze everything, train a new last layer |
| Small | no | use features from earlier layers; augment heavily |
| Large | yes | fine-tune the top blocks, then all |
| Large | no | fine-tune everything, or train from scratch |

**Recipe**: replace the last layer → freeze the rest and train a few epochs → unfreeze gradually with a learning rate 10 to 100 times smaller. Early layers (edges, textures) transfer best.

## Augmentation

Make new training images that keep the label.

- **Geometry**: flip, crop, rotate, zoom.
- **Colour**: brightness, contrast, noise, blur.
- **Mixing**: **Cutout** hides a patch. **Mixup** blends two images and their labels. **CutMix** pastes a patch of one onto another and mixes labels by area.
- **Automatic**: **RandAugment** picks N random operations at strength M.

**Worked example: CutMix.** Paste a 112×112 patch of a dog on a 224×224 cat. The patch covers 25%, so the label becomes 75% cat, 25% dog.

## Test-time augmentation

Predict on several versions of the image and average. A bit more accurate, several times slower.
!! Augmentation must keep the meaning. Turn a 6 upside down and it becomes a 9. Mirroring a chest X-ray moves the heart to the wrong side.
!! Use the same resizing and normalisation that the pre-trained model was trained with.
%% **Freeze, train the head, thaw slowly.**
::play augmentation
Q: You have 500 images in 5 classes. How do you build a classifier?
A: Transfer learning. Take a pre-trained network, freeze it, and train a small head with strong but sensible augmentation and stratified cross-validation. If there is room to improve, unfreeze the last block with a very small learning rate. I'd also try image embeddings with a simple logistic regression as a baseline, since with 100 images per class it is often hard to beat.
Q: What is the difference between feature extraction and fine-tuning?
A: In feature extraction, the pre-trained weights stay fixed and only a new head learns. In fine-tuning, some or all pre-trained weights are also updated, slowly. Extraction is fast and safe with little data; fine-tuning can do better with more.
? You have few images, similar to ImageNet. The safest start is
+ freeze the network and train a new final layer
- train from random weights
- fine-tune all layers with a large learning rate
- use no augmentation
= The learned features already fit; too few images would spoil them.
? Which augmentation is unsafe for reading handwritten digits?
- Small shifts
- Slight noise
+ 180° rotation
- Small changes of brightness
= It turns 6 into 9 but keeps the label 6.

=== object-detection | Object detection | 1
> Classification says "a dog". Detection says "a dog, here" for each object, with a box.
@ Playing "I spy" with a pencil: circle each thing you see, name it, and don't circle the same thing twice.
## Overlap: IoU

$$IoU=\frac{\text{area of overlap}}{\text{area of union}}$$

::fig iou || A prediction usually counts as correct if IoU with a true box is at least 0.5.

**Worked example.** Two 10×10 boxes, shifted by 5 sideways. Overlap 50, union 150: IoU = 0.33.

## Removing duplicates: NMS

Take the box with the highest score. Delete others of the same class that overlap it by more than, say, 0.5. Repeat. Crowds are hard: real neighbours overlap too, so **Soft-NMS** lowers scores instead of deleting.

## Families

| Family | How | Examples |
|---|---|---|
| Classic | sliding windows, hand-made features | Viola–Jones, HOG + SVM |
| Two-stage | propose regions, then classify | R-CNN, Fast, **Faster R-CNN** |
| One-stage | predict boxes directly on a grid | **YOLO**, **SSD**, RetinaNet |
| Transformer | a fixed set of queries, no NMS | DETR |

Two-stage was long the more accurate; one-stage is faster, and now close in accuracy.

- **SSD** predicts from feature maps of several sizes: big maps for small objects, small maps for big ones.
- **YOLO** ("you only look once") predicts everything in a single pass; good for live video.
- **Anchors** are preset box shapes that the network adjusts. Many newer models are anchor-free.
- **Viola–Jones** (2001): Haar-like light/dark patterns, fast sums with an **integral image**, AdaBoost to choose features, and a **cascade** that rejects easy non-faces early.

## Scoring: mAP

For one class, sort predictions by confidence, draw the precision–recall curve, and take its area: **AP**. Average over classes: **mAP**. COCO also averages over IoU thresholds from 0.50 to 0.95.
!! Small objects are the usual weak spot. Use higher resolution, tiling, or a feature pyramid (FPN).
!! Many background boxes against few objects is extreme imbalance. That is why focal loss was invented.
%% **IoU: how well? NMS: only once. mAP: overall.**
::play object-detection, iou-nms
Q: One-stage or two-stage detector: how do you choose?
A: By speed and object size. For live video or phones I'd start with a small YOLO. For maximum accuracy on small or crowded objects where time allows, such as medical or satellite images, I'd test Faster R-CNN or a transformer detector. I'd measure mAP and latency on the real hardware and look at errors by object size.
Q: Explain non-maximum suppression.
A: A detector often fires several times on one object. NMS sorts boxes by score, keeps the best, removes those that overlap it more than a threshold, and goes on with what remains. A low threshold may delete real neighbours in crowds; a high one leaves duplicates.
? Two boxes have an overlap of 20 and areas of 60 and 40. What is their IoU?
- 0.20
+ 0.25
- 0.50
- 0.33
= Union = 60 + 40 − 20 = 80, and 20/80 = 0.25.
? Why does SSD predict from several feature maps?
- To save memory
+ To detect objects of different sizes
- To remove duplicate boxes of one object
- To classify colours
= Large, early maps keep detail for small objects; later, coarser ones suit large objects.

=== segmentation | Segmentation and U-Net | 2
> Segmentation labels every pixel. U-Net shrinks the image to understand it, then grows it back, using shortcuts to recover detail.
@ A colouring book. Semantic: all sheep are white, all grass is green. Instance: sheep 1, sheep 2, sheep 3 each get their own colour.
| Kind | Output |
|---|---|
| Semantic | a class for each pixel |
| Instance | a separate mask for each object |
| Panoptic | both: every pixel, with objects told apart |

## U-Net

::fig unet || Left: what is in the picture. Right: where it is. The bridges carry fine detail across.

- **Encoder** (down): convolutions and pooling. The image gets smaller, the channels grow. Learns *what*.
- **Bottleneck**: the smallest, richest map.
- **Decoder** (up): upsampling or transposed convolution. Recovers *where*.
- **Skip connections**: copy encoder maps across and **concatenate** them, so borders stay sharp.

It was made for medical images and works with few examples, thanks to heavy augmentation. The same shape is used in diffusion models and Pix2Pix.

## Loss and score

$$Dice=\frac{2|A\cap B|}{|A|+|B|}\qquad IoU=\frac{|A\cap B|}{|A\cup B|}$$

Pixel accuracy misleads: if a tumour covers 1% of the image, predicting "nothing" scores 99%. Dice loss, often added to cross-entropy, focuses on the overlap.

**Worked example.** True mask 100 pixels, predicted 80, overlap 60. Dice $=120/180=0.67$. IoU $=60/120=0.5$.

**Mask R-CNN** adds a mask branch to Faster R-CNN for instances. **DeepLab** uses dilated convolutions to see wide without shrinking. **StarDist** suits round cells. **Segment Anything (SAM)** segments whatever you point at.
!! U-Net **concatenates** skip features. ResNet **adds** them. A favourite trick question.
!! Transposed convolutions can leave a checkerboard pattern. Upsampling followed by a convolution avoids it.
%% **Down = what. Up = where. Bridges = detail.**
Q: Explain the U-Net architecture and how it works.
A: It is an encoder–decoder shaped like a U. The encoder repeats convolutions and pooling to capture context while losing resolution. The decoder upsamples step by step back to full size. At each level, a skip connection joins the encoder's map to the decoder's, giving back the precise positions lost in pooling. A final 1×1 convolution gives a class for each pixel. It is usually trained with Dice plus cross-entropy.
Q: Semantic or instance segmentation for counting cars?
A: Instance, since semantic segmentation would merge touching cars into one region. If only counting matters and not the outlines, plain detection is cheaper still.
? In U-Net, skip connections mainly provide
- a smaller number of parameters
+ fine spatial detail for the decoder
- class labels
- regularisation
= Pooling throws away exact positions; the encoder's maps bring them back.
? Two masks overlap in 30 pixels; they have 40 and 60 pixels. What is their Dice score?
- 0.3
- 0.43
+ 0.6
- 0.75
= 2 × 30 / (40 + 60) = 0.6. (IoU would be 30/70 = 0.43.)

=== faces-metric-learning | Face recognition and self-supervised learning | 2
> Don't classify faces. Learn a space where photos of one person sit close together, then compare distances.
@ A doorman can't memorise a fixed list, because new guests come every day. He learns what makes two photos the same person.
::flow Detect the face > Align: eyes level > Embed: 128 to 512 numbers > Compare: cosine with stored faces

- **Verification** (1:1): "is this Asha?" Compare with one template.
- **Identification** (1:N): "who is this?" Search all of them.

A softmax over names would need retraining for each new person. With embeddings you just store one more vector: **one-shot learning**.

**Losses.** Triplet loss (FaceNet) pulls the same person together and pushes others away. **ArcFace** adds an angular margin to softmax, for tighter groups.

**Siamese network**: two inputs go through the *same* network, and you compare the outputs.

**Searching millions**: exact search is slow, so use libraries such as **FAISS**: cluster the vectors, look only in the nearest clusters, compress with product quantisation.

## Learning without labels

Invent a puzzle whose answer is free:

- **Pretext tasks**: which patch goes where (context prediction, jigsaw)? How was it rotated?
- **Contrastive**: two augmented views of one image should match and differ from all others. **SimCLR** needs large batches; **MoCo** and memory banks store negatives; **PIRL** makes the features ignore the puzzle's transformation. **SupCon** uses labels too: all images of one class are positives.
- **Without negatives**: BYOL, DINO.
- **Masked autoencoders**: hide 75% of the patches and rebuild them.

Then train a small classifier on the frozen features (a **linear probe**) to see how good they are.
!! Check error rates by skin tone, age and gender. Face systems have a record of uneven errors.
!! A photo held up to the camera can fool a system. Add **liveness** detection. Faces are sensitive data: get consent and follow the law.
%% **Same person: pull. Different: push.**
Q: How does a face recognition system add a new employee without retraining?
A: The network maps any face to an embedding. For a new employee, we take a few photos, compute embeddings and store their average. At the door we embed the live face and find the closest stored vector; if the similarity passes a threshold, it's a match. The threshold sets the balance of false accepts and false rejects.
Q: What is contrastive learning?
A: Learning by comparison instead of labels. Take one image, make two random views, and train the network so that their embeddings are close while those of other images are far. The features it learns transfer well to other tasks with few labels.
? Why do face systems use embeddings instead of a softmax over people?
- Softmax is slower
+ New people can be added without retraining
- Embeddings need no neural network
- Softmax can't handle images
= Adding someone means storing one more vector.
? In SimCLR, the positive pair is
- two images of the same class
+ two augmented views of the same image
- an image and its label
- two random images
= No labels are used. Images of the same class are positives in supervised contrastive learning.

=== vit-multimodal | Vision transformers and multimodal models | 2
> Cut the image into patches, treat them as words, and use a transformer. Train images and captions together, and one model understands both.
@ Reading a comic: each panel is a "word", and the story comes from how the panels relate.
## Vision transformer (ViT)

::flow Image: 224×224 > Patches: 196 of 16×16 > Linear embedding + position > Transformer encoder > Class

A 224×224 image with 16×16 patches gives $14\times14=196$ tokens.

| | CNN | ViT |
|---|---|---|
| Built-in assumptions | local, translation | few |
| Small data | better | needs pre-training |
| Huge data | good | better |
| Sees the whole image | only in deep layers | from the first layer |

**Swin** computes attention inside small windows that shift, so cost grows in line with image size instead of its square.

## CLIP: pictures meet words

Two encoders, one for images and one for text. For a batch of image–caption pairs, matching pairs should have high similarity and all others low.

**Zero-shot classification**: compare an image with "a photo of a cat", "a photo of a dog"… and pick the closest. No training on your classes at all.

## Vision–language models

::flow Image > Vision encoder > Projector: maps to the language model's space > Language model: reads image tokens with your question > Answer

Uses: questions about documents, describing images for blind people, reading charts, controlling a screen. Watch for errors in counting, small text and exact positions.
!! A ViT without pre-training on little data usually loses to a CNN.
!! Images cost tokens. High resolution means more tokens, more delay and more money.
%% **Patches are words. CLIP is a matchmaker.**
Q: When would you choose a CNN over a vision transformer?
A: With little data and no suitable pre-trained ViT, with tight limits on a small device, or when I need a well-tested, fast pipeline. With good pre-trained weights, ViTs match or beat CNNs and combine easily with text. Hybrids are a sensible middle.
Q: How does CLIP classify images it was never trained to classify?
A: It learned a shared space for images and text from hundreds of millions of captions. I write a sentence for each class, embed them and the image, and choose the sentence with the highest cosine similarity. Better wording ("a satellite photo of a forest") often improves the result.
? A 224×224 image cut into 32×32 patches gives how many patches?
- 196
+ 49
- 7
- 1,024
= 224 / 32 = 7 per side, so 7 × 7 = 49.
? CLIP is trained to
- draw new images from text
+ match images with their captions
- detect boxes
- predict the next word
= It is a contrastive model of image–text pairs.

=== style-explain-deploy | Style transfer, class maps and vision in production | 2
> Style transfer mixes the content of one image with the texture of another. Class activation maps show where a network looked. Production needs both speed and proof.
@ Sing a nursery rhyme in the style of an opera singer: same tune (content), different voice (style).
## Neural style transfer

Optimise the *image*, not the network. Use a frozen VGG.

- **Content loss**: match deep feature maps of the photo.
- **Style loss**: match **Gram matrices** of the painting: which features occur together, wherever they are.

## Where did it look?

**CAM / Grad-CAM**: weight the last feature maps by how much they matter for the class, add them up, and lay the heat map over the image.

It catches cheats. A model that tells wolves from huskies by the snow in the background will show heat on the snow.

## Shipping a vision model

| Problem | Remedy |
|---|---|
| Too slow | smaller model, lower resolution, quantisation to int8, TensorRT or ONNX Runtime |
| Works in the lab, not on site | collect images from the real camera; augment light and blur |
| No live labels | check confidence, input drift and a random sample by hand each week |
| Rare failures | send unsure cases to a person; add them to the training set |

**Video**: detect every few frames and **track** in between (SORT, DeepSORT, ByteTrack). For actions, use 3D convolutions or a video transformer.

**Deepfakes and face swaps** use face landmarks, blending, autoencoders with a shared encoder, or motion models. Detectors exist, but it is a race; provenance labels help.
!! A pretty heat map isn't proof of correct reasoning. Use it to find problems, not to declare success.
%% **Gram = style. Deep features = content. Heat map = where.**
::play background, model-shrinking, adversarial
Q: In production there is no ground truth. How do you check whether predictions are right?
A: Use indirect signs and samples. Watch the distribution of inputs (brightness, size), of predictions and of confidence for drift. Label a small random sample regularly to estimate real accuracy, plus all low-confidence cases. Compare with a second model and flag disagreements. Collect downstream signals, such as corrections by users or returned parts. Set an alert and a fallback when any of these moves.
Q: How do you make a detector run at 30 frames a second on a small device?
A: You have 33 ms per frame. Choose a small model, reduce the resolution to what the objects need, quantise to int8, and compile for the chip. Detect every third frame and track in between. Do decoding and pre-processing on hardware. Measure the whole pipeline: often reading and resizing take longer than the model.
? In neural style transfer, what is updated by gradient descent?
- The weights of VGG
+ The pixels of the output image
- The style image
- The Gram matrix directly
= The network is frozen and only measures; the picture itself is changed.
? A Grad-CAM map shows that a "horse" classifier focuses on a watermark in the corner. This suggests
- the model is excellent
+ the model learned a shortcut in the data
- the map is wrong and should be ignored
- more epochs are needed
= Horse photos shared a watermark; remove it and test again.
