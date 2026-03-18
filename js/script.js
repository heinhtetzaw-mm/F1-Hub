(() => {
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  const setActiveNav = () => {
    const path = location.pathname.split("/").pop() || "index.html";

    qsa("header nav a").forEach(a => {
      const href = (a.getAttribute("href") || "").split("/").pop();
      a.classList.toggle("is-active", href === path);
    });
  };

  const smoothAnchors = () => {
    qsa('a[href^="#"]').forEach(a => {
      a.addEventListener("click", e => {
        const id = a.getAttribute("href");
        const target = qs(id);

        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        history.pushState(null, "", id);
      });
    });
  };

  const headerEffects = () => {
    const header = qs("header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  };

  const revealOnScroll = () => {
    const items = [
      ...qsa(".content"),
      ...qsa(".driver-box"),
      ...qsa("table")
    ];

    items.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
    });

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach(el => io.observe(el));
  };

  const loadDrivers = () => {
    const container = qs("#drivers-container");
    if (!container) return;

    const drivers = [
      {
        name: "Max Verstappen",
        team: "Red Bull Racing",
        country: "Netherlands",
        championships: 4,
        image: "images/max.png"
      },
      {
        name: "Lewis Hamilton",
        team: "Ferrari",
        country: "United Kingdom",
        championships: 7,
        image: "images/lewis.png"
      },
      {
        name: "Charles Leclerc",
        team: "Ferrari",
        country: "Monaco",
        championships: 0,
        image: "images/charles.png"
      },
      {
        name: "Lando Norris",
        team: "McLaren",
        country: "United Kingdom",
        championships: 1,
        image: "images/lando.png"
      }
    ];

    drivers.forEach(driver => {
      const card = document.createElement("div");
      card.className = "driver-box";

      card.innerHTML = `
        <div class="driver-info">
          <h3>${driver.name}</h3>
          <p><strong>チーム：</strong>${driver.team}</p>
          <p><strong>国籍：</strong>${driver.country}</p>
          <p><strong>ワールドチャンピオン：</strong>${driver.championships}回</p>
        </div>
        <div class="driver-photo">
          <img src="${driver.image}" alt="${driver.name}">
        </div>
      `;

      container.appendChild(card);
    });
  };

  const loadTeams = () => {
    const container = qs("#teams-container");
    if (!container) return;

    const teams = [
      {
        name: "Ferrari",
        country: "Italy",
        founded: "1950",
        titles: 16,
        logo: "images/ferrari_logo.png",
        car: "images/ferrari_car.png"
      },
      {
        name: "Red Bull Racing",
        country: "Austria",
        founded: "2005",
        titles: 6,
        logo: "images/redbull_logo.png",
        car: "images/redbull_car.png"
      },
      {
        name: "Mercedes",
        country: "Germany",
        founded: "1954",
        titles: 8,
        logo: "images/mercedes_logo.png",
        car: "images/mercedes_car.png"
      },
      {
        name: "McLaren",
        country: "United Kingdom",
        founded: "1963",
        titles: 8,
        logo: "images/mclaren_logo.png",
        car: "images/mclaren_car.png"
      }
    ];

    teams.forEach(team => {
      const card = document.createElement("div");
      card.className = "driver-box";

      card.innerHTML = `
        <div class="driver-info">
          <div class="team-inline">
            <img class="team-inline-logo" src="${team.logo}" alt="${team.name}">
          </div>
          <h3>${team.name}</h3>
          <p><strong>本拠地：</strong>${team.country}</p>
          <p><strong>設立：</strong>${team.founded}年</p>
          <p><strong>コンストラクターズタイトル：</strong>${team.titles}回</p>
        </div>
        <div class="driver-photo">
          <img src="${team.car}" alt="${team.name}">
        </div>
      `;

      container.appendChild(card);
    });
  };

  const loadCircuits = () => {
    const tableBody = qs("#circuits-body");
    if (!tableBody) return;

    const circuits = [
      {
        name: "Monza",
        country: "Italy",
        length: "5.79 km"
      },
      {
        name: "Suzuka",
        country: "Japan",
        length: "5.81 km"
      },
      {
        name: "Silverstone",
        country: "United Kingdom",
        length: "5.89 km"
      },
      {
        name: "Spa-Francorchamps",
        country: "Belgium",
        length: "7.00 km"
      }
    ];

    circuits.forEach(circuit => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${circuit.name}</td>
        <td>${circuit.country}</td>
        <td>${circuit.length}</td>
      `;

      tableBody.appendChild(row);
    });
  };

  const init = () => {
    loadDrivers();
    loadTeams();
    loadCircuits();
    setActiveNav();
    smoothAnchors();
    headerEffects();
    revealOnScroll();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();