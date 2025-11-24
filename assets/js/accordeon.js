export const initAccordeon = () => {
  const accordeons = document.querySelectorAll('.accordeon');

  if (accordeons.length === 0) return;

  const handlerAccordeonClick = e => {
    const target = e.target;

    if (!target.classList.contains('accordeon__head')) return;

    const current = target.parentElement;
    const currentBody = current.querySelector('.accordeon__body');
    const active = document.querySelector('.accordeon.active');

    if (active && active !== current) {
      const activeBody = active.querySelector('.accordeon__body');
      active.classList.remove('active');
      activeBody.style.height = '0px';
    }

    current.classList.toggle('active');

    if (current.classList.contains('active')) {
      currentBody.style.height = currentBody.scrollHeight + 'px';
    } else {
      currentBody.style.height = '0px';
    }
  };

  accordeons.forEach(accordeon => accordeon.addEventListener('click', handlerAccordeonClick));
};
