// Set verified public or relative demo URLs only after owner approval.
const launchLinks = { chord: 'https://iel-chord.streamlit.app/', overture: 'overture/' };
for (const [id, href] of Object.entries(launchLinks)) {
  const anchor = document.getElementById(`${id}-link`);
  if (href && anchor) { anchor.href = href; anchor.hidden = false; }
}
