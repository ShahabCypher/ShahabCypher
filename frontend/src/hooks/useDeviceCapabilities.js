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

const capabilities = {
  isLowEnd:
    deviceMemory < 4 ||
    hardwareConcurrency < 4 ||
    (isMobile && devicePixelRatio < 2) ||
    !supportsWebGL,
  isMobile,
  supportsWebGL,
  devicePixelRatio,
};

export const useDeviceCapabilities = () => capabilities;
