/**
 * projects.js - Accessible Project Gallery Filtering
 * Adheres to WCAG 2.2 principles: Updates aria-pressed states and announces matches via aria-live.
 */

document.addEventListener('DOMContentLoaded', () => {
  initProjectFilters();
});

function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const liveStatus = document.getElementById('filter-status');
  
  if (!filterButtons.length || !projectCards.length || !liveStatus) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedFilter = button.getAttribute('data-filter');
      
      // Update ARIA pressed state on all buttons
      filterButtons.forEach(btn => {
        btn.setAttribute('aria-pressed', btn === button ? 'true' : 'false');
      });

      let matchCount = 0;
      
      // Filter projects list
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (selectedFilter === 'all' || category === selectedFilter) {
          card.style.display = 'flex';
          matchCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Accessible announcement of updated status for screen readers
      const categoryName = button.textContent.trim();
      const projectWord = matchCount === 1 ? 'project' : 'projects';
      
      let announcement = `Showing ${matchCount} ${projectWord} matching ${categoryName}.`;
      if (selectedFilter === 'all') {
        announcement = `Showing all ${matchCount} projects.`;
      }
      
      liveStatus.textContent = announcement;
    });
  });
}
