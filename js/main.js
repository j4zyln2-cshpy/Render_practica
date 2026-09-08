document.addEventListener("DOMContentLoaded", () => {
  const gamesGrid = document.getElementById("gamesGrid");
  const searchInput = document.getElementById("searchInput");
  const filterBtns = document.querySelectorAll(".filter-btn");

  const gameModal = document.getElementById("gameModal");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalBody = document.getElementById("modalBody");

  let currentFilter = "all";

  function renderGames(data) {
    gamesGrid.innerHTML = "";
    
    if (data.length === 0) {
      gamesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #aaa;">No se encontraron juegos que coincidan con la búsqueda.</p>`;
      return;
    }

    data.forEach(game => {
      const card = document.createElement("article");
      card.className = "game-card";
      card.dataset.id = game.id;
      
      card.innerHTML = `
        <div>
          <div class="card-header">
            <span class="game-tag">${game.category}</span>
            <span class="game-type">${game.type}</span>
          </div>
          <h2 class="game-title">${game.title}</h2>
          <p class="game-meta">${game.platform} • ${game.year}</p>
        </div>
        <p class="game-desc">${game.description}</p>
      `;

      card.addEventListener("click", () => openModal(game));

      gamesGrid.appendChild(card);
    });
  }

  // Abrir Modal
  function openModal(game) {
    modalBody.innerHTML = `
      <div class="modal-body-info">
        <h2>${game.title}</h2>
        <div class="modal-body-meta">
          <span class="modal-badge">${game.category}</span>
          <span class="modal-badge">${game.platform}</span>
          <span class="modal-badge">${game.year}</span>
          <span class="modal-badge">${game.type}</span>
        </div>
        <p>${game.description}</p>
      </div>
    `;
    gameModal.classList.add("open");
    gameModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    gameModal.classList.remove("open");
    gameModal.setAttribute("aria-hidden", "true");
  }

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && gameModal.classList.contains("open")) {
      closeModal();
    }
  });

  function filterAndSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    const filtered = gamesData.filter(game => {
      let matchesFilter = false;
      if (currentFilter === "all") {
        matchesFilter = true;
      } else if (currentFilter === "PartyDeportes") {
        matchesFilter = game.category === "Party" || game.category === "Deportes";
      } else if (currentFilter === "Otros") {
        matchesFilter = game.category === "Aventura" || game.category === "Editor" || game.category === "Puzle";
      } else {
        matchesFilter = game.category === currentFilter;
      }

      const matchesSearch = game.title.toLowerCase().includes(searchTerm) || 
                            game.platform.toLowerCase().includes(searchTerm) ||
                            game.year.toString().includes(searchTerm);

      return matchesFilter && matchesSearch;
    });

    renderGames(filtered);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      filterAndSearch();
    });
  });

  searchInput.addEventListener("input", filterAndSearch);

  renderGames(gamesData);
});