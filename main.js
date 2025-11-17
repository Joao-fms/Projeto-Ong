// main interactions: menu, modal, form validation (dark theme support)
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if(navToggle && mainNav){
    navToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      mainNav.setAttribute('aria-hidden', expanded ? 'true' : 'false');
      mainNav.classList.toggle('open');
    });
  }

  const donateModal = document.getElementById('donateModal');
  const donateBtns = document.querySelectorAll('#donateBtn, #donateBtn2');
  const modalClose = donateModal ? donateModal.querySelectorAll('.modal-close') : [];
  donateBtns.forEach(b => b && b.addEventListener('click', openModal));
  modalClose.forEach(btn => btn.addEventListener('click', closeModal));
  function openModal(){ if(donateModal){ donateModal.setAttribute('aria-hidden','false'); } }
  function closeModal(){ if(donateModal){ donateModal.setAttribute('aria-hidden','true'); } }

  const form = document.getElementById('signupForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const errs = form.querySelectorAll(':invalid');
      form.querySelectorAll('.error').forEach(el => el.style.display = 'none');
      if(errs.length){
        errs.forEach(inp => {
          const err = inp.closest('label').querySelector('.error');
          if(err) err.style.display = 'block';
          inp.focus();
        });
        return;
      }
      alert('Formulário enviado! Obrigado.');
      form.reset();
    });

    form.querySelectorAll('input,select').forEach(el=>{
      el.addEventListener('input', ()=> {
        const error = el.closest('label').querySelector('.error');
        if(error) error.style.display = el.checkValidity() ? 'none' : 'block';
      });
    });
  }
});
