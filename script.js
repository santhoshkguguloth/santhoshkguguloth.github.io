// Keep missing documents out of the link list. Adding a PDF at the configured
// path activates its link on the next page load; no HTML edits are required.
async function connectDocuments() {
  await Promise.all(Array.from(document.querySelectorAll('[data-document]'), async (slot) => {
    try {
      const response = await fetch(slot.dataset.document, { method: 'HEAD', cache: 'no-cache' });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) return;
      const link = document.createElement('a');
      link.href = slot.dataset.document;
      link.textContent = slot.dataset.label;
      slot.replaceChildren(link);
    } catch {
      // Offline, file:// previews, and unavailable documents retain their label.
    }
  }));
}
connectDocuments();
