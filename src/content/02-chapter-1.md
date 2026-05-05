---
title: "Chapter 1: The Rendering Pipeline"
type: chapter
---

The core of our physically based rendering (PBR) pipeline relies on solving the rendering equation in real-time. Because evaluating the hemisphere analytically is computationally prohibitive, we rely on Monte Carlo integration and importance sampling.

### The Rendering Equation

The foundation of our shading model is the general rendering equation, which computes the outgoing radiance $L_o$ from a point $x$ in direction $\omega_o$:

$$
L_o(x, \omega_o, \lambda, t) = L_e(x, \omega_o, \lambda, t) + \int_{\Omega} f_r(x, \omega_i, \omega_o, \lambda, t) L_i(x, \omega_i, \lambda, t) (\omega_i \cdot n) d\omega_i
$$

Where:
* $L_e$ is the emitted radiance.
* $f_r$ is the Bidirectional Reflectance Distribution Function (BRDF).
* $L_i$ is the incoming radiance from direction $\omega_i$.
* $n$ is the surface normal.

### Microfacet BRDF

We utilize the standard Cook-Torrance microfacet specular BRDF for most opaque surfaces:

$$
f_r(l, v) = \frac{D(h) F(v, h) G(l, v, h)}{4 (n \cdot l)(n \cdot v)}
$$

To optimize this for the GPU, we split the sum and precompute the environment map convolution, falling back on Split-Sum approximation for Image-Based Lighting (IBL).
