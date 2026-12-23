const form = document.getElementById('consulta-form');
const btn = document.getElementById('consulta-btn');
const estado = document.getElementById('consulta-estado');
const modal = document.getElementById('consulta-modal');
const cerrarModal = document.getElementById('consulta-modal-cerrar');

function abrirModal() {
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function ocultarModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

if (cerrarModal && modal) {
  cerrarModal.addEventListener('click', ocultarModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) ocultarModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      ocultarModal();
    }
  });
}

if (form && btn && estado) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Enviando...';
    estado.className = 'sm:col-span-2 hidden rounded-xl px-4 py-3 text-[15px] font-semibold';

    const datos = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(datos),
      });
      const data = await res.json();

      if (res.ok && data.success !== 'false' && data.success !== false) {
        form.reset();
        abrirModal();
      } else {
        throw new Error(data.message || 'Error al enviar');
      }
    } catch (err) {
      estado.textContent =
        'No se pudo enviar automáticamente. Escríbenos directo a gativet.chile@gmail.com o por WhatsApp.';
      estado.classList.add('bg-amber-50', 'text-amber-900');
      estado.classList.remove('hidden');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Enviar consulta por correo';
    }
  });
}