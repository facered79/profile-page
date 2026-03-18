// 스킬 태그에 hover 효과 (클릭 시 색상 토글)
document.querySelectorAll('.skill').forEach(el => {
  el.style.cursor = 'pointer';
  el.addEventListener('click', () => {
    el.classList.toggle('active');
    el.style.background = el.classList.contains('active')
      ? 'rgba(108, 99, 255, 0.35)'
      : '';
  });
});

// 현재 연도 자동 업데이트
const footer = document.querySelector('footer p');
if (footer) {
  footer.textContent = footer.textContent.replace(/\d{4}/, new Date().getFullYear());
}
