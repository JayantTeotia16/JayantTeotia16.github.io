---
title: Finding objects underwater
category: Projects
place: ARTPARK, IISc Bangalore
when: 2021 – 2022
date: 2022-03-01
image: /images/UW.png
image_alt: Detections on an underwater radar image
summary: Object detection on noisy radar images, with synthetic data to make up for scarce samples and a pruned, distilled model for speed.
redirect_from:
  - "/portfolio/95Underwater OD/"
---

Unlike most detection projects, this one worked on radar (synthetic aperture radar) images instead of RGB photos.

- **Cleaning the signal:** I tested many preprocessing techniques to reduce additive and multiplicative (speckle) noise.
- **Too few samples:** GANs and autoencoders generated synthetic images, which improved classification accuracy.
- **Detection:** I trained YOLOv3, Faster R-CNN and SSD on the same dataset in TensorFlow.
- **Speed:** model pruning plus knowledge distillation from the full model into the pruned one cut YOLOv3's inference time on an NVIDIA A6000 without a significant drop in accuracy.
