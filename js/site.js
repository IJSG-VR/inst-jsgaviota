/* Reproductor de música ambiental */
const TRACKS = [
  { title: "Children's Folk", artist: "Grand Project", url: "/grand_project-children-folk-130485.mp3" },
  { title: "Solo Flute", artist: "Ribhav Agrawal", url: "/ribhavagrawal-no-copyright-solo-flute-music-476638.mp3" }
];
let mAudio = new Audio(), mPlaying = false, mTrack = 0;
mAudio.volume = 0.35;
function mLoad(idx) {
  mTrack = (idx + TRACKS.length) % TRACKS.length;
  mAudio.src = TRACKS[mTrack].url;
  document.getElementById('mp-title').textContent = TRACKS[mTrack].title;
  document.getElementById('mp-artist').textContent = TRACKS[mTrack].artist;
  if (mPlaying) mAudio.play();
}
function mToggle() {
  if (mPlaying) { mAudio.pause(); mPlaying = false; }
  else { mAudio.play(); mPlaying = true; }
  document.getElementById('mp-btn').textContent = mPlaying ? '⏸' : '▶';
}
function mPrev() { mLoad(mTrack - 1); }
function mNext() { mLoad(mTrack + 1); }
mAudio.addEventListener('ended', () => { mLoad(mTrack + 1); mAudio.play(); mPlaying = true; });
document.getElementById('mp-vol').addEventListener('input', function () { mAudio.volume = this.value / 100; });
mLoad(0);
let mpOpen = false;
document.getElementById('mp-toggle').addEventListener('click', function () {
  const panel = document.getElementById('mp-panel');
  mpOpen = !mpOpen;
  panel.style.maxHeight = mpOpen ? '260px' : '0px';
  panel.style.opacity = mpOpen ? '1' : '0';
  this.textContent = mpOpen ? '×' : '🎵';
});

/* Formulario de consultas (solo en /contacto) */
(function() {
      var form = document.getElementById("form-consultas");
      if (!form) return;
      var statusMsg = document.getElementById("form-status");

      form.addEventListener("submit", function(event) {
        event.preventDefault();
        var formData = new FormData(form);
        var payload = Object.fromEntries(formData.entries());

        // Validar teléfono: debe ser 54 + 9 + código de área + número (13 dígitos)
        var telRaw = (payload.Telefono || '').replace(/[\s\-\(\)\+\.]/g, '');
        var hintEl = document.getElementById('telefono-hint');
        if (!/^549\d{8,10}$/.test(telRaw)) {
          hintEl.style.color = '#c0392b';
          hintEl.style.fontWeight = '600';
          hintEl.innerHTML = '⚠️ Formato incorrecto. El número debe incluir código de país y el 9:<br>'
            + '<strong>54 + 9 + código de área + número</strong><br>'
            + 'Ej: <strong>5491168461572</strong> (BsAs) &nbsp;·&nbsp; <strong>5493584112491</strong> (Cba) &nbsp;·&nbsp; <strong>5493546XXXXXXX</strong> (Villa Rumipal)';
          document.getElementById('campo-telefono').focus();
          return;
        }
        // Formato válido: guardar el número limpio (sin espacios ni símbolos)
        payload.Telefono = telRaw;
        // Resetear hint a su estado original
        hintEl.style.color = '#888';
        hintEl.style.fontWeight = 'normal';
        hintEl.innerHTML = 'Incluí código de país y el 9: <strong>54 + 9 + código de área + número</strong><br>'
          + 'Ej: <strong>5491168461572</strong> (Buenos Aires) &nbsp;·&nbsp; <strong>5493584112491</strong> (Córdoba)';

        fetch(form.action, {
          method: "POST",
          body: JSON.stringify(payload),
          headers: {
            'Content-Type': 'application/json'
          }
        }).then(response => {
          if (response.ok) {
            statusMsg.innerHTML = "¡Gracias! Tu consulta ha sido enviada. Te contactaremos a la brevedad.";
            statusMsg.style.color = "var(--green-sage)";
            statusMsg.style.display = "block";
            form.reset();
          } else {
            statusMsg.innerHTML = "Hubo un error. Por favor intentá de nuevo.";
            statusMsg.style.color = "red";
            statusMsg.style.display = "block";
          }
        }).catch(() => {
          statusMsg.innerHTML = "Hubo un error de conexión. Intentá de nuevo.";
          statusMsg.style.color = "red";
          statusMsg.style.display = "block";
        });
      });
})();

/* ── Hamburger menu — mobile-responsive branch ── */
(function() {
  const btn = document.getElementById('navHamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', function() {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Cerrar al hacer clic en un enlace
  links.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();
