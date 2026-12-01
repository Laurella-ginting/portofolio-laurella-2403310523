document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.getElementById("filter-status");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "semua" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
          visibleCount++;
        } else {
          card.classList.add("hidden");
        }
      });

      if (selectedCategory === "semua") {
        filterStatus.textContent = `Menampilkan semua karya (${visibleCount} proyek)`;
      } else {
        const categoryName = button.textContent;
        filterStatus.textContent = `Menampilkan kategori ${categoryName} (${visibleCount} proyek)`;
      }
    });
  });
});