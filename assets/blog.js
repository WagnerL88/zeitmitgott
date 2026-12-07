{
  document.documentElement.classList.add('js');
  const items = document.querySelectorAll('.reveal');
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); } }), {threshold: .12});
  items.forEach(el => io ? io.observe(el) : el.classList.add('seen'));
  const onScroll = () => { for (const el of items) if (!el.classList.contains('seen') && el.getBoundingClientRect().top < innerHeight) el.classList.add('seen'); };
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  // Prototyp: die echte Anmeldung (Supabase → Brevo, Double-Opt-in) kommt beim Einbau ins Site
  document.querySelectorAll('form.anm').forEach(f => f.addEventListener('submit', ev => {
    ev.preventDefault();
    f.parentNode.querySelector('.ok').textContent = 'Fast geschafft: Bitte bestätige deine Anmeldung über den Link in deiner E-Mail.';
  }));
}
