document.querySelectorAll(".control-panel").forEach(panel => {
  const swatch = panel.querySelector(".preview-swatch");
  const premium = panel.classList.contains("premium-panel");

  function updateRange(input) {
    const value = Number(input.value);
    const key = input.dataset.key;
    const output = input.parentElement.querySelector("output");
    if (output) output.textContent = key === "rotation" ? `${value}°` : key === "brightness" ? `${value}%` : `${value}`;
    input.style.setProperty("--value", `${(value / Number(input.max)) * 100}%`);

    const controls = Object.fromEntries(
      [...panel.querySelectorAll("input[type=range]")].map(el => [el.dataset.key, Number(el.value)])
    );
    const hue = controls.rotation || 0;
    const bright = 0.55 + (controls.brightness || 0) / 220;
    const frost = (controls.frost || 0) / 100;
    const blur = Math.round(frost * 5);
    const gradient = premium
      ? `linear-gradient(${hue}deg, hsl(${220 + hue/9} 90% 76%), hsl(${270 + hue/5} 75% 78%), hsl(${310 + hue/8} 72% 82%))`
      : `linear-gradient(${hue}deg, hsl(211 82% ${Math.min(88, 48 + bright*15)}%), hsl(218 65% ${Math.min(82, 40 + bright*13)}%))`;
    swatch.style.background = gradient;
    swatch.style.filter = `brightness(${bright}) blur(${blur * .12}px)`;
    swatch.style.boxShadow = `inset 0 1px ${2 + (controls.depth || 0)/20}px #ffffff99, 0 5px ${8 + (controls.refraction || 0)/5}px ${premium ? "#9580ee" : "#5286d5"}${Math.round(12 + (controls.dispersion || 0)*.2).toString(16).padStart(2,"0")}`;
  }

  panel.querySelectorAll('input[type="range"]').forEach(input => {
    input.addEventListener("input", () => updateRange(input));
    updateRange(input);
  });

  panel.querySelector(".effect-select").addEventListener("change", event => {
    const presets = {
      Glass: [78,56,98,60],
      Frosted: [52,72,35,92],
      Crystal: [95,82,88,12],
      "Soft Blur": [38,44,22,78]
    };
    const keys = ["refraction","depth","dispersion","frost"];
    keys.forEach((key,index) => {
      const control = panel.querySelector(`[data-key="${key}"]`);
      control.value = presets[event.target.value][index];
      updateRange(control);
    });
  });
});
