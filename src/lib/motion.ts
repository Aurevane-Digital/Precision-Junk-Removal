export const MOTION_EASE = {
  expoOut: 'expo.out',
  quartOut: 'power3.out',
  inOut: 'power2.inOut',
  none: 'none',
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches;
}

export interface SplitWordsResult {
  words: HTMLElement[];
  revert: () => void;
}

/**
 * Splits visible text nodes inside an element into masked word spans for
 * staggered reveal animations while preserving nested inline elements
 * (such as colored spans or line breaks) and screen-reader text.
 */
export function splitWordsIntoSpans(element: HTMLElement): SplitWordsResult {
  const originalHTML = element.innerHTML;
  const originalAriaLabel = element.getAttribute('aria-label');
  const accessibleText = (element.textContent || '').replace(/\s+/g, ' ').trim();

  if (accessibleText && !originalAriaLabel) {
    element.setAttribute('aria-label', accessibleText);
  }

  const words: HTMLElement[] = [];

  const processNode = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent || '';
      if (!text.trim()) return;

      const fragment = document.createDocumentFragment();
      const tokens = text.split(/(\s+)/);

      for (const token of tokens) {
        if (!token) continue;
        if (/^\s+$/.test(token)) {
          fragment.appendChild(document.createTextNode(token));
        } else {
          const mask = document.createElement('span');
          mask.className = 'inline-block overflow-hidden align-top leading-[inherit] -my-[0.04em] py-[0.04em]';
          mask.setAttribute('aria-hidden', 'true');

          const inner = document.createElement('span');
          inner.className = 'inline-block will-change-transform';
          inner.textContent = token;

          mask.appendChild(inner);
          fragment.appendChild(mask);
          words.push(inner);
        }
      }

      node.parentNode?.replaceChild(fragment, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      if (el.tagName === 'BR' || el.dataset.motionNoSplit === 'true') return;
      // Copy childNodes because replaceChild mutates the live NodeList
      Array.from(el.childNodes).forEach(processNode);
    }
  };

  Array.from(element.childNodes).forEach(processNode);

  return {
    words,
    revert: () => {
      element.innerHTML = originalHTML;
      if (originalAriaLabel === null) {
        element.removeAttribute('aria-label');
      } else {
        element.setAttribute('aria-label', originalAriaLabel);
      }
    },
  };
}
