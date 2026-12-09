// Detected once per page load: every call used to create its own WebGL context
// and render once with wrong defaults before an effect fixed them.
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
  navigator.userAgent
);

const canvas = document.createElement("canvas");
const supportsWebGL = !!(
  canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
);

const devicePixelRatio = window.devicePixelRatio || 1;
const hardwareConcurrency = navigator.hardwareConcurrency || 4;
const deviceMemory = navigator.deviceMemory || 4; // GB
// shortcut: read once per load like the rest, so changing the OS setting applies on the next reload (the CSS side reacts at once)
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const capabilities = {
  isLowEnd:
    deviceMemory < 4 ||
    hardwareConcurrency < 4 ||
    (isMobile && devicePixelRatio < 2) ||
    !supportsWebGL,
  isMobile,
  supportsWebGL,
  devicePixelRatio,
  prefersReducedMotion,
};

export const useDeviceCapabilities = () => capabilities;
