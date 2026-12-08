# Control Panel UI Upgrade

Interactive, responsive recreation of the uploaded **CONTROL PANEL UI UPGRADE** video.

## Recreated from the video
- Side-by-side Basic Control Panel and Premium Control Panel.
- Effect selector defaulted to **Glass**.
- Large gradient preview swatch.
- Rotation and Brightness compact controls.
- Four effect sliders: Refraction (78), Depth (56), Dispersion (98), Frost (60).
- Basic panel with blue accents and white surface.
- Premium panel with lavender/purple surfaces, cyan-to-purple slider fills, and soft shadows.
- HTML and CSS code preview panels.

## Interactions
- All sliders update their displayed values and preview swatch.
- Rotation and brightness update the preview appearance.
- Effect dropdown presets: Glass, Frosted, Crystal, Soft Blur.
- Responsive layout stacks the two panels on narrow screens.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
control-panel-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video shows the panel labels and default values clearly. The original code panes are too small to transcribe reliably, so the project is a faithful runnable implementation of the visible design and behavior, not a byte-for-byte extraction of the source code.
