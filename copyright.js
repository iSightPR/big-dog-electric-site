(() => {
  const year = document.querySelector("[data-copyright-year]");
  function updateYear() {
    const now = new Date();
    year.textContent = String(now.getFullYear());
    // Keep an open tab current across local midnight, even on New Year's Eve.
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    setTimeout(updateYear, midnight - now);
  }
  updateYear();
})();
