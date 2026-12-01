# 4DJM Project Page

Live website: https://jiayuding031020.github.io/4DJM/

Project homepage for **4DJM: 4D Judgement Model for Dynamic Scene Assertion Verification**.

- Code: https://github.com/K5urum1Z3/4DJM
- Dataset: https://huggingface.co/datasets/dyuan311/4D-scene-QA
- Paper: not yet published. No PDF is hosted in this repository.

This repository hosts the academic project page. Training and evaluation code is in the code repository linked above.

## Deployment

GitHub Pages serves the `main` branch from the repository root. `.nojekyll` enables direct static-file publication. No package installation or build step is required.

For local preview:

```sh
python -m http.server 8765
```

## Source and results

All author metadata, dataset statistics, method descriptions, figures, and reported results follow the supplied v2 manuscript. The zero-shot view contains the four foundation-model baselines only. The fine-tuned view compares LoRA baselines against the full 4DJM, whose language backbone also uses LoRA. No zero-shot 4DJM result is claimed. OakInk2 results are direct transfer without OakInk2 fine-tuning.

No conference acceptance, DOI, or arXiv identifier is claimed without verified publication metadata. Figures are sourced from the 4DJM manuscript. Noto Sans is bundled locally with its OFL license under `assets/fonts/`. The page layout is inspired by CausalSplat, with an independently written implementation.
