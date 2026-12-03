// Set verified public or relative demo URLs only after owner approval.
const launchLinks = { chord: 'https://iel-chord.streamlit.app/', tempo: 'https://iel-tempo.streamlit.app/', soundcheck: 'https://iel-soundcheck.streamlit.app/', echo: 'https://iel-echo.streamlit.app/', overture: 'overture/' };
for (const [id, href] of Object.entries(launchLinks)) {
  const anchor = document.getElementById(`${id}-link`);
  if (href && anchor) { anchor.href = href; anchor.hidden = false; }
}
// When the Chord demo is published, the hero's primary action opens it; otherwise it stays on the case study.
const heroPrimary = document.getElementById('hero-primary');
if (launchLinks.chord && heroPrimary) { heroPrimary.href = launchLinks.chord; heroPrimary.textContent = 'Try Chord, the commercial demo ↗'; }
