"use client";

import { useEffect } from "react";

export default function CaseStudyDeepLinks() {
  useEffect(() => {
    function openCase(fragment: string) {
      if (!fragment.startsWith("#")) return;
      const target = document.getElementById(fragment.slice(1));
      if (target instanceof HTMLDetailsElement && target.hasAttribute("data-case-study")) {
        target.open = true;
      }
    }

    function openCurrentCase() {
      openCase(window.location.hash);
    }

    function openLinkedCase(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-case-link]");
      if (link) openCase(link.hash);
    }

    openCurrentCase();
    window.addEventListener("hashchange", openCurrentCase);
    document.addEventListener("click", openLinkedCase);
    return () => {
      window.removeEventListener("hashchange", openCurrentCase);
      document.removeEventListener("click", openLinkedCase);
    };
  }, []);

  return null;
}
