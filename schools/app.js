
(function () {
  // Seed data: predictable for automation verification
  const schools = [
    { id: 1, name: "Sunrise Public School", courseType: "CBSE", city: "Pune" },
    { id: 2, name: "City Model School", courseType: "ICSE", city: "Pune" },
    { id: 3, name: "Green Valley High", courseType: "CBSE", city: "Mumbai" },
    { id: 4, name: "Riverdale Academy", courseType: "State Board", city: "Delhi" },
    { id: 5, name: "Harmony Public School", courseType: "CBSE", city: "Pune" },
    { id: 6, name: "Lotus High School", courseType: "ICSE", city: "Delhi" },
    { id: 7, name: "Blue Ridge School", courseType: "State Board", city: "Pune" }
  ];

  const els = {
    year: document.getElementById("year"),
    // Menu links
    menuHome: document.getElementById("menu-home"),
    menuSchools: document.getElementById("menu-schools"),
    menuContact: document.getElementById("menu-contact"),
    // Sections
    homeSection: document.getElementById("home-section"),
    schoolsSection: document.getElementById("schools-section"),
    contactSection: document.getElementById("contact-section"),
    // Form & controls
    form: document.getElementById("search-form"),
    courseType: document.getElementById("courseType"),
    city: document.getElementById("city"),
    schoolName: document.getElementById("schoolName"),
    results: document.getElementById("results"),
    btnSearch: document.getElementById("btn-search"),
    // Home buttons
    homeCtaSearch: document.getElementById("home-cta-search"),
    homeCtaLearn: document.getElementById("home-cta-learn"),
  };

  // Set current year
  els.year.textContent = new Date().getFullYear();

  // Simple router: show one section at a time
  function showSection(sectionId) {
    const map = {
      "home": els.homeSection,
      "schools": els.schoolsSection,
      "contact": els.contactSection
    };
    Object.values(map).forEach(sec => sec.style.display = "none");
    if (map[sectionId]) map[sectionId].style.display = "";

    // Update active menu
    [els.menuHome, els.menuSchools, els.menuContact].forEach(a => a.classList.remove("active"));
    if (sectionId === "home") els.menuHome.classList.add("active");
    if (sectionId === "schools") els.menuSchools.classList.add("active");
    if (sectionId === "contact") els.menuContact.classList.add("active");

    // Focus management for automation visibility
    if (sectionId === "schools") {
      els.courseType.focus();
    }
  }

  // Menu clicks
  els.menuHome.addEventListener("click", (e) => { e.preventDefault(); showSection("home"); });
  els.menuSchools.addEventListener("click", (e) => { e.preventDefault(); showSection("schools"); });
  els.menuContact.addEventListener("click", (e) => { e.preventDefault(); showSection("contact"); });

  // Home CTA -> Schools
  els.homeCtaSearch.addEventListener("click", () => showSection("schools"));
  // Home Learn -> bring a small tip
  els.homeCtaLearn.addEventListener("click", () => {
    alert("Tip: Select Course-Type = CBSE and City = Pune, then click Search to view demo results.");
  });

  // Render function
  function renderResults(list) {
    els.results.innerHTML = ""; // clear
    let status = document.getElementById("search-status");
    if (!status) {
      status = document.createElement("div");
      status.id = "search-status";
      status.setAttribute("data-test", "search-status");
      status.className = "muted";
      // insert before results
      els.results.parentElement.insertBefore(status, els.results);
    }

    if (!list || list.length === 0) {
      status.textContent = "Search results not found.";
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.id = "no-results";
      empty.textContent = "No results found. Try different filters.";
      els.results.appendChild(empty);
      return;
    }

    status.textContent = `Search results displayed (${list.length}).`;
    list.forEach((s) => {
      const item = document.createElement("div");
      item.className = "result-item";
      item.setAttribute("data-test", "result-item");
      item.setAttribute("data-id", String(s.id));
      item.innerHTML = `
        <strong>${s.name}</strong><br />
        <span class="muted">Course-Type: ${s.courseType} • City: ${s.city}</span>
      `;
      els.results.appendChild(item);
    });
  }

  // Safe filter with basic exception handling
  function filterSchools({ courseType, city, schoolName }) {
    try {
      let list = schools.slice();
      if (courseType) list = list.filter((s) => s.courseType === courseType);
      if (city) list = list.filter((s) => s.city === city);
      if (schoolName && schoolName.trim().length > 0) {
        const q = schoolName.trim().toLowerCase();
        list = list.filter((s) => s.name.toLowerCase().includes(q));
      }
      return list;
    } catch (err) {
      console.error("Filter error:", err);
      return []; // fallback safe
    }
  }

  // Initialize: show Home by default and empty results once
  showSection("home");
  renderResults([]); // prepare status region once

  // Submit handler
  els.form.addEventListener("submit", (e) => {
    e.preventDefault();
    els.results.setAttribute("aria-busy", "true");

    const input = {
      courseType: els.courseType.value,
      city: els.city.value,
      schoolName: els.schoolName.value
    };

    const list = filterSchools(input);
    renderResults(list);
    els.results.setAttribute("aria-busy", "false");
  });
})();
