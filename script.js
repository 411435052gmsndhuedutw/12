function filterWorks(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  document.querySelectorAll('.work-card').forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function openModal(title, tag, desc, imgSrc) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalTag').textContent = tag;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalImg').src = imgSrc;
  document.getElementById('detailModal').classList.add('open');
}

function closeModal() {
  document.getElementById('detailModal').classList.remove('open');
}

window.addEventListener('click', function(e) {
  const modal = document.getElementById('detailModal');
  if (modal && e.target === modal) {
    closeModal();
  }
});
