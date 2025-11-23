const timelineItems = document.querySelectorAll('.timeline-item');

function fadeTimeline() {
  const triggerBottom = window.innerHeight * 0.85;

  timelineItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;
    if(itemTop < triggerBottom) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', fadeTimeline);
fadeTimeline(); // trigger on page load
