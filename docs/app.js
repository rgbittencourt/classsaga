document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach((item) => item.classList.toggle('active', item === button));
    document.querySelectorAll('.view').forEach((view) => view.classList.toggle('active', view.id === button.dataset.view));
  });
});

document.querySelectorAll('.student-link').forEach((button) => {
  button.addEventListener('click', () => {
    const student = document.getElementById('student');
    const match = [...student.options].find((option) => option.textContent === button.textContent);
    if (match) student.value = match.value;
    button.closest('tr').style.background = '#fff8ed';
  });
});
