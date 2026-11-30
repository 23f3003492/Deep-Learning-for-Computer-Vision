window.VisionAtlasExtra = [
  {
    "index": 60,
    "lesson": {
      "week": 0,
      "part": 1,
      "title": "Applications and Case Studies",
      "why": "",
      "answer": "Computer vision is used wherever information must be extracted from images or video. Face recognition compares visual identity features, pose estimation locates body joints, and image generation produces new visual content. These applications may look different, but they use familiar ideas: extracting features, learning patterns and generating or interpreting predictions. For an exam, choose an application, describe its input and output, and identify the main vision technique used.",
      "sections": [
        {
          "title": "Human understanding",
          "text": "Face recognition and human pose estimation use visual features to identify people or estimate joint locations."
        },
        {
          "title": "Image and video generation",
          "text": "The generative-model lectures illustrate image manipulation and synthesis of time-varying video."
        },
        {
          "title": "Why optional",
          "text": "These case studies illustrate the covered algorithms rather than introducing an additional compulsory syllabus unit."
        }
      ],
      "formula": [],
      "example": "",
      "diagram": "pipeline",
      "source_part": 1,
      "source": {
        "filename": "DL4CV_Week07_Part04.pdf, DL4CV_Week07_Part05.pdf, DL4CV_Week11_Part04.pdf, DL4CV_Week11_Part05.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w0-applications-and-case-studies",
      "optional": true,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 61,
    "lesson": {
      "week": 0,
      "part": 2,
      "title": "Few-shot and Zero-shot Learning",
      "why": "",
      "answer": "Few-shot learning is the ability to learn a new category from only a small number of labeled examples. Zero-shot learning goes a step further: it tries to recognize a new category without labeled training images of that category, using descriptions or other shared information. Both aim to reduce dependence on large labeled datasets. For example, a system might identify a new animal using three examples, or use a text description to recognize one it has never been shown in training.",
      "sections": [
        {
          "title": "Few-shot setting",
          "text": "Provide a few labeled examples from a new class and learn to classify further examples of that class."
        },
        {
          "title": "Zero-shot setting",
          "text": "Use semantic attributes or other side information to connect seen classes with unseen classes."
        },
        {
          "title": "Strategies",
          "text": "The lecture discusses augmenting limited data and matching-based approaches that compare a query with support examples."
        }
      ],
      "formula": [],
      "example": "A model trained on many animal classes may recognize a newly introduced species from only a few photographs (few-shot), or from a descriptive attribute representation (zero-shot).",
      "diagram": "matching",
      "source_part": 2,
      "source": {
        "filename": "DL4CV_Week12_Part01.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w0-few-shot-and-zero-shot-learning",
      "optional": true,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 62,
    "lesson": {
      "week": 0,
      "part": 3,
      "title": "Adversarial Robustness",
      "why": "",
      "answer": "An adversarial example is an input deliberately changed to make an AI model give the wrong answer. The change may be small enough that the image still looks normal to a human. White-box methods use information such as model gradients to design the change, while black-box methods work without direct access to those gradients. Adversarial robustness is the study of how reliably a model performs when faced with such carefully chosen disturbances. It matters for safety-sensitive visual systems.",
      "sections": [
        {
          "title": "Adversarial perturbation",
          "text": "Alter the image enough to fool the classifier while keeping the input visually similar to the original."
        },
        {
          "title": "White-box attacks",
          "text": "An attacker with model-gradient access may optimize input perturbations directly; the lecture discusses gradient-based methods including projected gradient descent."
        },
        {
          "title": "Black-box attacks",
          "text": "If gradients are unavailable, attackers may use surrogate models or estimate gradients from model queries."
        },
        {
          "title": "Defense objective",
          "text": "Robust training and evaluation examine performance under plausible worst-case perturbations instead of clean images alone."
        }
      ],
      "formula": [],
      "example": "A classifier identifies a stop sign correctly, but a carefully constructed perturbation changes its prediction while the image appears nearly unchanged.",
      "diagram": "pipeline",
      "source_part": 3,
      "source": {
        "filename": "DL4CV_Week12_Part03.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w0-adversarial-robustness",
      "optional": true,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 63,
    "lesson": {
      "week": 0,
      "part": 4,
      "title": "Pruning and Model Compression",
      "why": "",
      "answer": "Model compression tries to make a trained neural network smaller or faster so it can run on phones, cameras or other devices with limited resources. Pruning removes less useful weights or connections. Quantization uses lower-precision numbers to save memory and sometimes computation. Knowledge distillation trains a smaller model to imitate a larger one. Each method tries to reduce cost while keeping enough accuracy for the intended task.",
      "sections": [
        {
          "title": "Pruning",
          "text": "Remove low-importance connections or parameters and retrain the remaining network to recover performance."
        },
        {
          "title": "Quantization",
          "text": "Represent weights and activations using fewer bits to reduce storage and sometimes accelerate computation."
        },
        {
          "title": "Knowledge distillation",
          "text": "Train a smaller student model to imitate outputs or softened predictions from a larger teacher model."
        },
        {
          "title": "Trade-off",
          "text": "Compression balances model size and inference cost against predictive quality."
        }
      ],
      "formula": [],
      "example": "A mobile vision system may prune small weights and use lower-precision arithmetic to fit its model into restricted memory.",
      "diagram": "pipeline",
      "source_part": 4,
      "source": {
        "filename": "DL4CV_Week12_Part04.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w0-pruning-and-model-compression",
      "optional": true,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 64,
    "lesson": {
      "week": 0,
      "part": 5,
      "title": "Neural Architecture Search",
      "why": "",
      "answer": "Neural Architecture Search (NAS) automates part of neural-network design. Instead of a researcher manually trying many layer arrangements, a search procedure explores possible networks and measures how well they perform. The search space defines what kinds of layers and connections are allowed; the search strategy chooses which candidates to try. Results are evaluated using accuracy and often speed or model size. The main drawback is that searching and training many candidates can be expensive.",
      "sections": [
        {
          "title": "Search space",
          "text": "Defines allowed operations and connections, such as layer types, blocks, width and depth."
        },
        {
          "title": "Search strategy",
          "text": "Selects promising architectures, using methods such as reinforcement learning, evolutionary search or surrogate-based optimization."
        },
        {
          "title": "Performance estimation",
          "text": "Scores candidates by validation accuracy and possibly compute cost or latency."
        },
        {
          "title": "Practical trade-off",
          "text": "Architecture search can be expensive; the chosen search space and evaluation budget strongly affect the outcome."
        }
      ],
      "formula": [],
      "example": "A search procedure explores several convolutional block arrangements and selects one with the best accuracy under a mobile-inference budget.",
      "diagram": "architectures",
      "source_part": 5,
      "source": {
        "filename": "DL4CV_Week12_Part05.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w0-neural-architecture-search",
      "optional": true,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 65,
    "lesson": {
      "week": 0,
      "part": 6,
      "title": "Recent Developments",
      "why": "",
      "answer": "Recent computer-vision methods show several directions of development. Vision Transformers use attention to connect different regions of an image. Diffusion models generate pictures by reversing a noise process. Vision-language models match images with text, making captioning, retrieval and visual question answering possible. More capable multimodal models combine those representations with language models. These are broad themes from the course, not a ranked list of the newest systems.",
      "sections": [
        {
          "title": "Transformers in vision",
          "text": "Vision Transformers and segmentation/detection Transformers model relationships between spatial regions using attention."
        },
        {
          "title": "Generative image models",
          "text": "Diffusion models generate images by iteratively denoising random samples and can be guided by text prompts."
        },
        {
          "title": "Vision and language",
          "text": "Contrastive image–text models such as CLIP learn shared semantic representations; later multimodal assistants combine visual encoders with language models."
        },
        {
          "title": "Exam focus",
          "text": "Know the broad motivation and one representative example for each direction. These are selected developments relevant to your syllabus, not a claim about the newest 2026 models."
        }
      ],
      "formula": [],
      "example": "",
      "diagram": "recent",
      "source_part": 6,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "SegFormer (NeurIPS 2021)",
            "https://proceedings.neurips.cc/paper/2021/hash/64f1f27bf1b4ec22924fd0acb550c235-Abstract.html"
          ],
          [
            "DDPM (NeurIPS 2020)",
            "https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html"
          ],
          [
            "CLIP (2021)",
            "https://arxiv.org/abs/2103.00020"
          ]
        ]
      },
      "id": "w0-recent-developments",
      "optional": true,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 66,
    "lesson": {
      "week": 0,
      "part": 7,
      "title": "From VLMs to MM-LLMs: LLaVA, Video ChatGPT, ChatGPT-4V, Gemini 1.5",
      "why": "",
      "answer": "A multimodal large language model can respond to information from more than just text. When given an image or video, a visual encoder extracts features, which are connected to a language model so it can answer questions or describe the scene. LLaVA is built around visual instruction following; Video-ChatGPT extends visual conversation to video; GPT-4V supports image-grounded questions; and Gemini 1.5 handles long multimodal inputs. The common idea is combining visual evidence with language reasoning.",
      "sections": [
        {
          "title": "LLaVA",
          "text": "Connects an image encoder to a language model and uses visual instruction tuning to learn image-grounded conversations."
        },
        {
          "title": "Video-ChatGPT",
          "text": "Adapts the idea to video by extracting visual features from frames and using a language model to answer questions about events over time."
        },
        {
          "title": "GPT-4V",
          "text": "Adds image understanding to GPT-4 so users can ask questions involving both text and pictures; the published system card describes capabilities and safety considerations, not full model internals."
        },
        {
          "title": "Gemini 1.5",
          "text": "A multimodal model family designed for long-context understanding across text, images, audio and video, including lengthy inputs."
        },
        {
          "title": "Common pipeline",
          "text": "Visual input → visual encoder/features → alignment or projection into the language model → generated response."
        }
      ],
      "formula": [],
      "example": "Given a diagram and “Explain the arrows,” an MM-LLM combines visual evidence with the written question and generates a contextual answer.",
      "diagram": "mmllm",
      "source_part": 7,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "LLaVA original paper",
            "https://arxiv.org/abs/2304.08485"
          ],
          [
            "Video-ChatGPT paper (ACL 2024)",
            "https://aclanthology.org/2024.acl-long.679/"
          ],
          [
            "GPT-4V System Card",
            "https://openai.com/index/gpt-4v-system-card/"
          ],
          [
            "Gemini 1.5 technical report",
            "https://arxiv.org/abs/2403.05530"
          ]
        ]
      },
      "id": "w0-from-vlms-to-mm-llms-llava-video-chatgpt-chatgpt-4v-gemini-1-5",
      "optional": true,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 67,
    "lesson": {
      "week": 0,
      "part": 8,
      "title": "DALL-E 1, 2, 3 and Imagen",
      "why": "",
      "answer": "Text-to-image systems create pictures from written prompts. The prompt describes objects, colors or relationships, and the model attempts to generate an image matching that description. DALL-E 1 uses autoregressive generation of image tokens, while later systems such as DALL-E 2 and Imagen use diffusion-based image generation. DALL-E 3 places particular emphasis on following detailed descriptions. The key exam point is the common task and the major difference in how these generations are modeled.",
      "sections": [
        {
          "title": "DALL-E 1",
          "text": "An autoregressive Transformer models a sequence of text tokens and discrete image tokens to generate images from descriptions."
        },
        {
          "title": "DALL-E 2",
          "text": "Uses CLIP-related representations, a prior model and a diffusion decoder to generate images conditioned on text."
        },
        {
          "title": "DALL-E 3",
          "text": "Emphasizes following detailed prompts and uses improved training captions to strengthen text–image alignment."
        },
        {
          "title": "Imagen",
          "text": "Uses a pretrained text encoder with cascaded diffusion models to generate and progressively increase image resolution."
        },
        {
          "title": "Exam comparison",
          "text": "DALL-E 1 uses autoregressive token generation. DALL-E 2 and Imagen use diffusion-based image generation, while DALL-E 3 focuses strongly on prompt-following through better captions."
        }
      ],
      "formula": [],
      "example": "The prompt “a blue bird perched on a yellow bicycle” specifies objects, colors and spatial relations that the generation system attempts to reproduce.",
      "diagram": "dalle",
      "source_part": 8,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "DALL-E original paper",
            "https://arxiv.org/abs/2102.12092"
          ],
          [
            "DALL-E 2 research",
            "https://arxiv.org/abs/2204.06125"
          ],
          [
            "DALL-E 3 research",
            "https://cdn.openai.com/papers/dall-e-3.pdf"
          ],
          [
            "Imagen (NeurIPS 2022)",
            "https://proceedings.neurips.cc/paper_files/paper/2022/hash/ec795aeadae0b7d230fa35cbaf04c041-Abstract.html"
          ]
        ]
      },
      "id": "w0-dall-e-1-2-3-and-imagen",
      "optional": true,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  }
];
