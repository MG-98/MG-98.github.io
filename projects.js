// Code samples: GitHub projects shown in the "Code samples" section, in display order.
// (The four main projects are written out in index.html.)
// Each card is: figure -> objective -> result.
//   title, areas (list; each becomes an area filter, the first is shown on the card), year, where
//   tags:   short labels shown on the card
//   skills: skills this code demonstrates; must match a name in SKILL_GROUPS below (they become the skill filters)
//   objective: what the project set out to do
//   result:    the measured final result   (or)   outcome: what was delivered, when nothing was measured
//   figure:    { img, fit: "contain" | "cover" }  a real figure from the project
//           or { draw: "maze" | "pipeline" | ... } a diagram drawn in main.js (marked "diagram")
//           or { script: "..." }                  a text excerpt
//   wide (optional): card spans the full row, figure beside the text
//   bars (optional): [[label, value 0-1, "ref"|"bad"|"best"], ...] small F1 chart under the result
//   repo (optional): GitHub repo under MG-98 -> "View code"
//   link (optional): any other URL, e.g. slides or a detail page
const CODE_SAMPLES = [
  { title: "LLM quantization with AWQ", areas: ["Efficient ML", "NLP"], year: "2026", where: "MIT 6.5940 EfficientML.ai lab",
    objective: "Quantize OPT-1.3B's weights to 3 bits (about 10× smaller) without losing quality, using activation-aware weight quantization (AWQ).",
    result: "Perplexity 17.91 with AWQ, against 123.88 for plain 3-bit rounding (FP32: 14.47). Scaling the 1% most-activated channels works best at 2× (shown); those channels cause 9× their share of the quantization error.",
    figure: { img: "assets/projects/llm-quantization-awq.png", fit: "contain" }, tags: ["AWQ", "Quantization", "LLMs", "PyTorch"], skills: ["Python", "PyTorch", "Quantization", "LLMs", "Matplotlib"],
    repo: "efficientml-labs" },
  { title: "LLM serving with CI/CD and containers", areas: ["Engineering & MLOps"], where: "Personal project",
    objective: "Practise production ML engineering end to end: continuous integration, containerized training and LLM serving.",
    outcome: "A Dockerized /chat API serving smollm2:135m through Ollama and gunicorn; every change to the training code is linted and tested by GitHub Actions.",
    figure: { draw: "pipeline" }, tags: ["Docker", "Flask", "Ollama", "CI/CD"], skills: ["Python", "Docker", "GitHub Actions", "Flask / REST APIs", "LLM serving", "scikit-learn", "Testing"],
    repo: "AI-ML-Engineering-Practice---CI-CD-Containerization-LLM-Serving" },
  { title: "Traffica: cooperative traffic control", areas: ["Agents & search"], year: "2021", where: "Team project",
    objective: "Ease traffic congestion by making adaptive traffic lights and connected autonomous vehicles cooperate.",
    outcome: "Agents simulated on a SUMO intersection model, in three versions.",
    figure: { draw: "intersection" }, tags: ["Python", "SUMO", "Multi-agent"], skills: ["Python", "Multi-agent systems", "Simulation"], repo: "Traffica" },
  { title: "AES library", areas: ["Security & systems"], year: "2021", where: "Team project",
    objective: "Implement the AES standard with a clean object-oriented design, then make it faster.",
    result: "Output matches OpenSSL bit for bit (NIST vectors, 14 tests); spreading ECB blocks over processes cut a 1 MB round trip from 388 s to 100 s (3.9× on 4 cores).",
    figure: { draw: "aes" }, tags: ["Python", "Cryptography", "Multiprocessing", "Testing"], skills: ["Python", "Cryptography", "Multiprocessing", "Testing"], repo: "AES-library" },
  { title: "Pac-Man search and multi-agent AI", areas: ["Agents & search"], year: "2021", where: "Team project · UC Berkeley Pac-Man",
    objective: "Implement search and adversarial agents (minimax, alpha-beta pruning, expectimax) for Pac-Man.",
    result: "The team's expectimax agent won all 10 test games (average score 1,082); I wrote the minimax, alpha-beta and expectimax agents, which pass every autograder test.",
    figure: { draw: "maze" }, tags: ["Search", "Expectimax", "Python"], skills: ["Python", "Search & game AI"], repo: "The-Pac-Man-Projects" },
  { title: "Dog breed classifier", areas: ["Computer vision"], year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Tell whether a photo shows a dog, a human or neither, then name the dog's breed (or the breed a human resembles) among 133 breeds.",
    result: "76% test accuracy with a transfer-learned ResNet-50, against 12% for a CNN trained from scratch (836 test images).",
    figure: { img: "assets/projects/dog-breed.jpg", fit: "cover" }, tags: ["CNN", "Transfer learning", "PyTorch", "OpenCV"], skills: ["Python", "PyTorch", "CNNs", "Transfer learning", "OpenCV"], repo: "dog-app-CNN" },
  { title: "Sentiment analysis deployed on SageMaker", areas: ["NLP", "Engineering & MLOps"], year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Classify movie reviews as positive or negative and serve the model to users through a web app.",
    result: "84.6% test accuracy on 25,000 IMDb reviews with an LSTM, served from a SageMaker endpoint through Lambda and API Gateway.",
    figure: { img: "assets/projects/sagemaker-webapp.svg", fit: "contain" }, tags: ["AWS SageMaker", "LSTM", "AWS Lambda"], skills: ["Python", "PyTorch", "RNNs / LSTMs", "AWS", "NLTK"], repo: "Sentiment-Analysis-Sagemaker" },
  { title: "Text classification benchmark", areas: ["NLP"], year: "2021",
    objective: "Benchmark text classifiers on 20 Newsgroups, from embedding networks and Keras models to a pretrained BERT.",
    result: "81.6% test accuracy across the 20 categories with a simple embedding network, ahead of fine-tuned BERT (76.0%) and a BiLSTM (68.2%).",
    figure: { img: "assets/projects/text-classification.png", fit: "contain" }, tags: ["BERT", "scikit-learn", "PyTorch", "NLP"], skills: ["Python", "PyTorch", "TensorFlow / Keras", "Transformers (BERT)", "RNNs / LSTMs", "scikit-learn", "NLTK"], repo: "Text-classification" },
  { title: "Sentiment analysis of YouTube comments", areas: ["NLP", "Big data"], year: "2021", where: "Big data analytics project",
    objective: "Measure how positive viewers are towards a video from its comments, and which categories the video belongs to.",
    outcome: "Positivity scores for videos from 250k comments, and a category distribution per video predicted from its comments (shown); built with PySpark.",
    figure: { img: "assets/projects/youtube-categories.png", fit: "contain" }, tags: ["PySpark", "YouTube API", "NLP"], skills: ["Python", "PySpark", "NLTK", "pandas", "Matplotlib"],
    repo: "-Sentiment-analysis-for-Youtube-comments" },
  { title: "Video description with image captioning", areas: ["Computer vision", "NLP"], year: "2021", where: "Computer vision course",
    objective: "Describe a whole video for blind users by extending an image-captioning model trained on COCO.",
    outcome: "A narrated video: the sample was split into 23 scenes, each captioned and read aloud with text-to-speech.",
    figure: { img: "assets/projects/video-captioning.jpg", fit: "contain" }, tags: ["CNN + LSTM", "COCO", "OCR", "Computer vision"], skills: ["Python", "PyTorch", "CNNs", "RNNs / LSTMs", "Transfer learning"],
    repo: "image-captioning-for-vedio-discreption" },
  { title: "Face generation with GANs", areas: ["Computer vision"], year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Generate new, realistic faces with a deep convolutional GAN trained on CelebA.",
    result: "Recognizable 32 × 32 faces generated from random noise (shown above), with stable adversarial training.",
    figure: { img: "assets/projects/face-generation.jpg", fit: "contain" }, tags: ["DCGAN", "PyTorch", "Generative models"], skills: ["Python", "PyTorch", "GANs", "CNNs"], repo: "face-generation" },
  { title: "TV script generation", areas: ["NLP"], year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Write new Seinfeld scenes with a word-level LSTM trained on nine seasons of scripts.",
    result: "Training loss 3.37 after 10 epochs (target < 3.5); the output keeps the script format, as the excerpt shows.",
    figure: { script: "george: i'm a very nice person, and i don't even think so.\njerry: i don't know.\nkramer: (to jerry) you know, i don't have a little nervous.\njerry: what?\ngeorge: i don't even want to know how much i want." },
    tags: ["LSTM", "PyTorch", "Text generation"], skills: ["Python", "PyTorch", "RNNs / LSTMs"], repo: "Tv-script-generation" },
  { title: "Bike-sharing demand from scratch", areas: ["Time series"], year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Predict bike-sharing ridership with a neural network written from scratch in NumPy.",
    result: "Validation MSE 0.147 (training 0.065); predictions follow the daily ridership pattern but overshoot over the Christmas holidays (shown).",
    figure: { img: "assets/projects/bike-sharing.png", fit: "contain" }, tags: ["NumPy", "Regression"], skills: ["Python", "NumPy", "pandas", "Matplotlib"], repo: "Predicting-Bike-Sharing-Data-" },
  { title: "League of Legends analytics with PySpark", areas: ["Big data"], year: "2021", where: "Big data project",
    objective: "Run a full big-data analytics project on League of Legends patch 10.9 match data.",
    outcome: "Champion and item win, pick and ban rates, champion–item and champion–champion synergies, and suggested item builds for 65 champions.",
    figure: { img: "assets/projects/lol-winrate.png", fit: "contain" }, tags: ["PySpark", "Big data"], skills: ["Python", "PySpark", "pandas", "Matplotlib"], repo: "LOL-pyspark" },
];

// Not shown on the site for now (no measured result). Move an entry into CODE_SAMPLES above to show it.
const MORE_SAMPLES = [
  { title: "Parallel k-means and merge sort", areas: ["Security & systems"], year: "2021", where: "Parallel programming course",
    objective: "Speed up k-means clustering and merge sort on shared-memory machines.",
    outcome: "Parallel C implementations with OpenMP, with test cases.",
    figure: { draw: "threads" }, tags: ["C", "OpenMP"], skills: ["C / C++", "Parallel computing"], repo: "OpenMP" },
  { title: "Caching proxy server", areas: ["Security & systems"], year: "2021", where: "Lab assignment",
    objective: "Build a web proxy that caches the pages it forwards.",
    outcome: "A working caching proxy server in Python.",
    figure: { draw: "proxy" }, tags: ["Python", "Sockets"], skills: ["Python"], repo: "Implementation-of-a-Proxy-Server" },
  { title: "RSA in MATLAB", areas: ["Security & systems"], year: "2021", where: "Course project",
    objective: "Implement RSA encryption from first principles.",
    outcome: "Prime and key generation, extended GCD, modular inverse and fast modular exponentiation, all from scratch.",
    figure: { draw: "rsa" }, tags: ["MATLAB", "Cryptography"], skills: ["MATLAB", "Cryptography"], repo: "RSA" },
  { title: "OFDM transceiver for IEEE 802.11a", areas: ["Signal processing"], year: "2021", where: "Course project",
    objective: "Implement the OFDM system specified in the IEEE 802.11a wireless LAN standard.",
    outcome: "A MATLAB implementation of the system's first part.",
    figure: { draw: "ofdm" }, tags: ["MATLAB", "Signal processing"], skills: ["MATLAB"], repo: "OFDM" },
];

// Skill filters in the "Code samples & skills" section, by group.
// A skill used by no code sample is shown greyed out (used in research or work, no public code).
// group.filter = false: plain list, never a filter (e.g. spoken languages).
const SKILL_GROUPS = [
  { group: "Deep learning", skills: ["PyTorch", "TensorFlow / Keras", "CNNs", "RNNs / LSTMs", "Transformers (BERT)", "GANs", "Transfer learning", "Quantization", "LLMs", "SpeechBrain"] },
  { group: "ML & data", skills: ["scikit-learn", "NumPy", "pandas", "Matplotlib", "NLTK", "OpenCV", "PySpark", "SQL"] },
  { group: "MLOps & cloud", skills: ["Docker", "GitHub Actions", "Kubernetes", "AWS", "Flask / REST APIs", "LLM serving", "ClearML", "Optuna", "Hydra"] },
  { group: "Programming & CS", skills: ["Python", "C / C++", "JavaScript", "MATLAB", "Testing", "Multiprocessing", "Cryptography", "Search & game AI", "Multi-agent systems", "Simulation"] },
  { group: "Languages", filter: false, skills: ["English · business level", "German · A2, improving"] },
];
