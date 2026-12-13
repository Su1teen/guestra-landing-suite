import "@testing-library/jest-dom";

Object.defineProperty(window, "scrollTo", { writable: true, value: () => {} });

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// jsdom не умеет canvas: WebGL-шар и карта преломления просто не включаются.
Object.defineProperty(HTMLCanvasElement.prototype, "getContext", { writable: true, value: () => null });

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: class IntersectionObserver {
    observe = () => {};
    unobserve = () => {};
    disconnect = () => {};
  },
});

Object.defineProperty(window, "ResizeObserver", {
  writable: true,
  value: class ResizeObserver {
    observe = () => {};
    unobserve = () => {};
    disconnect = () => {};
  },
});
