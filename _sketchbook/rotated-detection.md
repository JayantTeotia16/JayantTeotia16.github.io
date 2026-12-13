---
title: Detecting objects from a bird's-eye view
category: Projects
place: RBCCPS, IISc Bangalore
when: 2022 – 2024
date: 2023-06-01
image: /images/OOD.png
image_alt: Rotated bounding boxes on an aerial image
summary: Seen from above there's no "up", so objects appear at any angle. Rotation-equivariant detectors handle that far better.
redirect_from:
  - "/portfolio/93OrientedOD/"
---

Images taken from a bird's-eye view are "gravity-free": the objects in them can be rotated to any angle. Ordinary detectors struggle here, because they need a lot of data and augmentation to cover every possible rotation. Models that are rotation-equivariant and rotation-invariant do much better.

- I trained and ran **ReDet** (Rotation-Equivariant Detector) and **Oriented R-CNN** on our own drone dataset, which has both bird's-eye and slant-angle views.
- On the public DOTA benchmark, ReDet and Oriented R-CNN reach 80.10% and 80.87% mAP.
- The models were trained on an NVIDIA A6000 and deployed on an NVIDIA DGX.
