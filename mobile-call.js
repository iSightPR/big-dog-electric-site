(() => {
  const link = document.createElement("a");
  link.className = "mobile-call";
  link.href = "tel:+17194602162";
  link.setAttribute("aria-label", "Call (719) 460-2162");
  link.innerHTML = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M3 3h5l2 5-3 2c1.5 3 4 5.5 7 7l2-3 5 2v5C11 22 2 13 3 3Z"/>
  </svg>Call (719) 460-2162`;
  document.body.append(link);

  // Keep form controls and the analytics settings button unobstructed.
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    link.hidden = visible.size > 0;
  });
  document.querySelectorAll("form, .isight-analytics-settings").forEach(element => observer.observe(element));
})();
