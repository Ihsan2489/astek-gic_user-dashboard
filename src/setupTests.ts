import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => {
    let listener: ((e: MediaQueryListEvent) => void) | null = null;

    const mql = {
      matches: false,
      media: query,
      onchange: null,
      addListener: (cb: any) => {
        listener = cb;
      },
      removeListener: () => {
        listener = null;
      },
      addEventListener: (_: string, cb: any) => {
        listener = cb;
      },
      removeEventListener: () => {
        listener = null;
      },
      dispatchEvent: () => true,
    };

    return mql;
  },
});