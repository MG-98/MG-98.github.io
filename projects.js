// Code samples: GitHub projects shown in the "Code samples" section, in display order.
// (The four main projects are written out in index.html.)
// Each card is: figure -> objective -> result.
//   title, category (becomes a filter), year, where, tags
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
  { title: "LLM serving with CI/CD and containers", category: "Systems & engineering", where: "Personal project",
    objective: "Practise production ML engineering end to end: continuous integration, containerized training and LLM serving.",
    outcome: "A Dockerized /chat API serving smollm2:135m through Ollama and gunicorn; every change to the training code is linted and tested by GitHub Actions.",
    figure: { draw: "pipeline" }, tags: ["Docker", "Flask", "Ollama", "CI/CD"],
    repo: "AI-ML-Engineering-Practice---CI-CD-Containerization-LLM-Serving" },
  { title: "Traffica: cooperative traffic control", category: "AI & deep learning", year: "2021", where: "Team project",
    objective: "Ease traffic congestion by making adaptive traffic lights and connected autonomous vehicles cooperate.",
    outcome: "Agents simulated on a SUMO intersection model, in three versions.",
    figure: { draw: "intersection" }, tags: ["Python", "SUMO", "Multi-agent"], repo: "Traffica" },
  { title: "AES library", category: "Systems & engineering", year: "2021", where: "Team project",
    objective: "Implement the AES standard with a clean object-oriented design, then make it faster.",
    result: "Output matches OpenSSL bit for bit (NIST vectors, 14 tests); spreading ECB blocks over processes cut a 1 MB round trip from 388 s to 100 s (3.9× on 4 cores).",
    figure: { draw: "aes" }, tags: ["Python", "Cryptography", "Multiprocessing", "Testing"], repo: "AES-library" },
  { title: "Pac-Man search and multi-agent AI", category: "AI & deep learning", year: "2021", where: "Team project · UC Berkeley Pac-Man",
    objective: "Implement search and adversarial agents (minimax, alpha-beta pruning, expectimax) for Pac-Man.",
    result: "The team's expectimax agent won all 10 test games (average score 1,082); I wrote the minimax, alpha-beta and expectimax agents, which pass every autograder test.",
    figure: { draw: "maze" }, tags: ["Search", "Expectimax", "Python"], repo: "The-Pac-Man-Projects" },
  { title: "Dog breed classifier", category: "AI & deep learning", year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Tell whether a photo shows a dog, a human or neither, then name the dog's breed (or the breed a human resembles) among 133 breeds.",
    result: "76% test accuracy with a transfer-learned ResNet-50, against 12% for a CNN trained from scratch (836 test images).",
    figure: { img: "assets/projects/dog-breed.jpg", fit: "cover" }, tags: ["CNN", "Transfer learning", "PyTorch", "OpenCV"], repo: "dog-app-CNN" },
  { title: "Sentiment analysis deployed on SageMaker", category: "NLP & data", year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Classify movie reviews as positive or negative and serve the model to users through a web app.",
    result: "84.6% test accuracy on 25,000 IMDb reviews with an LSTM, served from a SageMaker endpoint through Lambda and API Gateway.",
    figure: { img: "assets/projects/sagemaker-webapp.svg", fit: "contain" }, tags: ["AWS SageMaker", "LSTM", "AWS Lambda"], repo: "Sentiment-Analysis-Sagemaker" },
  { title: "Text classification benchmark", category: "NLP & data", year: "2021",
    objective: "Benchmark text classifiers on 20 Newsgroups, from embedding networks and Keras models to a pretrained BERT.",
    result: "81.6% test accuracy across the 20 categories with a simple embedding network, ahead of fine-tuned BERT (76.0%) and a BiLSTM (68.2%).",
    figure: { img: "assets/projects/text-classification.png", fit: "contain" }, tags: ["BERT", "scikit-learn", "PyTorch", "NLP"], repo: "Text-classification" },
  { title: "Sentiment analysis of YouTube comments", category: "NLP & data", year: "2021", where: "Big data analytics project",
    objective: "Measure how positive viewers are towards a video from its comments, and which categories the video belongs to.",
    outcome: "Positivity scores for videos from 250k comments, and a category distribution per video predicted from its comments (shown); built with PySpark.",
    figure: { img: "assets/projects/youtube-categories.png", fit: "contain" }, tags: ["PySpark", "YouTube API", "NLP"],
    repo: "-Sentiment-analysis-for-Youtube-comments" },
  { title: "Video description with image captioning", category: "AI & deep learning", year: "2021", where: "Computer vision course",
    objective: "Describe a whole video for blind users by extending an image-captioning model trained on COCO.",
    outcome: "A narrated video: the sample was split into 23 scenes, each captioned and read aloud with text-to-speech.",
    figure: { img: "assets/projects/video-captioning.jpg", fit: "contain" }, tags: ["CNN + LSTM", "COCO", "OCR", "Computer vision"],
    repo: "image-captioning-for-vedio-discreption" },
  { title: "Face generation with GANs", category: "AI & deep learning", year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Generate new, realistic faces with a deep convolutional GAN trained on CelebA.",
    result: "Recognizable 32 × 32 faces generated from random noise (shown above), with stable adversarial training.",
    figure: { img: "assets/projects/face-generation.jpg", fit: "contain" }, tags: ["DCGAN", "PyTorch", "Generative models"], repo: "face-generation" },
  { title: "TV script generation", category: "NLP & data", year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Write new Seinfeld scenes with a word-level LSTM trained on nine seasons of scripts.",
    result: "Training loss 3.37 after 10 epochs (target < 3.5); the output keeps the script format, as the excerpt shows.",
    figure: { script: "george: i'm a very nice person, and i don't even think so.\njerry: i don't know.\nkramer: (to jerry) you know, i don't have a little nervous.\njerry: what?\ngeorge: i don't even want to know how much i want." },
    tags: ["LSTM", "PyTorch", "Text generation"], repo: "Tv-script-generation" },
  { title: "Bike-sharing demand from scratch", category: "AI & deep learning", year: "2021", where: "Udacity Deep Learning Nanodegree",
    objective: "Predict bike-sharing ridership with a neural network written from scratch in NumPy.",
    result: "Validation MSE 0.147 (training 0.065); predictions follow the daily ridership pattern but overshoot over the Christmas holidays (shown).",
    figure: { img: "assets/projects/bike-sharing.png", fit: "contain" }, tags: ["NumPy", "Regression"], repo: "Predicting-Bike-Sharing-Data-" },
  { title: "League of Legends analytics with PySpark", category: "NLP & data", year: "2021", where: "Big data project",
    objective: "Run a full big-data analytics project on League of Legends patch 10.9 match data.",
    outcome: "Champion and item win, pick and ban rates, champion–item and champion–champion synergies, and suggested item builds for 65 champions.",
    figure: { img: "assets/projects/lol-winrate.png", fit: "contain" }, tags: ["PySpark", "Big data"], repo: "LOL-pyspark" },
];

// Not shown on the site for now (no measured result). Move an entry into CODE_SAMPLES above to show it.
const MORE_SAMPLES = [
  { title: "Parallel k-means and merge sort", category: "Systems & engineering", year: "2021", where: "Parallel programming course",
    objective: "Speed up k-means clustering and merge sort on shared-memory machines.",
    outcome: "Parallel C implementations with OpenMP, with test cases.",
    figure: { draw: "threads" }, tags: ["C", "OpenMP"], repo: "OpenMP" },
  { title: "Caching proxy server", category: "Systems & engineering", year: "2021", where: "Lab assignment",
    objective: "Build a web proxy that caches the pages it forwards.",
    outcome: "A working caching proxy server in Python.",
    figure: { draw: "proxy" }, tags: ["Python", "Sockets"], repo: "Implementation-of-a-Proxy-Server" },
  { title: "RSA in MATLAB", category: "Systems & engineering", year: "2021", where: "Course project",
    objective: "Implement RSA encryption from first principles.",
    outcome: "Prime and key generation, extended GCD, modular inverse and fast modular exponentiation, all from scratch.",
    figure: { draw: "rsa" }, tags: ["MATLAB", "Cryptography"], repo: "RSA" },
  { title: "OFDM transceiver for IEEE 802.11a", category: "Systems & engineering", year: "2021", where: "Course project",
    objective: "Implement the OFDM system specified in the IEEE 802.11a wireless LAN standard.",
    outcome: "A MATLAB implementation of the system's first part.",
    figure: { draw: "ofdm" }, tags: ["MATLAB", "Signal processing"], repo: "OFDM" },
];
