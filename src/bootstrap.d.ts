declare module 'bootstrap' {
  export class Modal {
    constructor(element: Element | string, options?: Record<string, unknown>);
    show(): void;
    hide(): void;
    toggle(): void;
    dispose(): void;
  }

  export class Collapse {
    constructor(element: Element | string, options?: {toggle?: boolean});
    static getOrCreateInstance(
      element: Element | string,
      options?: {toggle?: boolean},
    ): Collapse;
    show(): void;
    hide(): void;
    toggle(): void;
    dispose(): void;
  }
}
