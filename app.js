const lab = {
  phone: "51981135138",
  symptoms: [
    {
      id: "fuerza",
      label: "Pierde fuerza o jalones",
      bench: "combustible",
      focus: "inyectores",
      level: 62,
      metric: "3.8 BAR · 62%",
      wave: "0,48 40,48 52,14 64,82 76,48 130,48 142,16 154,80 166,48 230,48 242,14 254,82 266,48 330,48 342,18 354,78 366,48 400,48",
      readout: "Caudal de inyector 62% del nominal",
      summary: "Prioriza atomización y estanqueidad en riel antes de sustituir piezas."
    },
    {
      id: "arranque",
      label: "Le cuesta arrancar",
      bench: "combustible",
      focus: "bomba",
      level: 38,
      metric: "2.1 BAR · 38%",
      wave: "0,48 60,26 120,70 180,28 240,68 300,30 360,66 400,48",
      readout: "Presión de bomba 2.1 bar, bajo referencia",
      summary: "Verifica retención y entrega bajo carga para descartar caída inicial."
    },
    {
      id: "electrico",
      label: "Falla eléctrica o corto",
      bench: "diagnostico",
      focus: "escaner",
      level: 74,
      metric: "0.8V DROP · 74%",
      wave: "0,48 50,48 70,12 90,84 110,48 210,48 230,18 250,78 270,48 400,48",
      readout: "Caída de tensión 0.8 V en circuito",
      summary: "Aísla masas, derivaciones y módulos de encendido con lectura directa."
    },
    {
      id: "tablero",
      label: "Tablero apagado o errático",
      bench: "tablero",
      focus: "tablero",
      level: 45,
      metric: "CAN BUS · 45%",
      wave: "0,48 55,22 110,74 165,28 220,70 275,32 330,66 400,48",
      readout: "Alimentación de clúster intermitente",
      summary: "Revisa líneas de alimentación, soldaduras y trama de instrumentación."
    }
  ],
  benches: [
    {
      id: "combustible",
      label: "Inyección y combustible",
      tests: [
        { id: "inyectores", code: "01", name: "Pruebas de inyectores", metric: "3.8 BAR · 88%", pct: 88, wave: "0,48 40,48 52,14 64,82 76,48 130,48 142,16 154,80 166,48 230,48 242,14 254,82 266,48 330,48 342,18 354,78 366,48 400,48", measure: "Caudal por cilindro, goteo y forma del abanico a presión de banco." },
        { id: "bomba", code: "02", name: "Pruebas de bomba de gasolina", metric: "4.2 BAR · 92%", pct: 92, wave: "0,48 60,26 120,70 180,28 240,68 300,30 360,66 400,48", measure: "Presión máxima, caudal y si la bomba sostiene la entrega." },
        { id: "sensores", code: "03", name: "Pruebas de sensores de gasolina", metric: "0.4–4.6V · 81%", pct: 81, wave: "0,72 80,64 160,48 240,34 320,24 400,20", measure: "Curva del nivel y señal del sensor de presión de combustible." },
        { id: "limpieza", code: "04", name: "Limpieza de inyectores", metric: "96% FLOW · 96%", pct: 96, wave: "0,48 45,18 90,78 135,20 180,76 225,18 270,78 315,20 360,76 400,48", measure: "Ultrasonido y caudal nuevo, comparado con la lectura inicial." }
      ]
    },
    {
      id: "diagnostico",
      label: "Diagnóstico y bobinas",
      tests: [
        { id: "escaner", code: "05", name: "Escáner de sistema eléctrico", metric: "12.6V BUS · 78%", pct: 78, wave: "0,48 50,48 70,12 90,84 110,48 210,48 230,18 250,78 270,48 400,48", measure: "Códigos, datos en vivo y voltajes de sensores contra referencia." },
        { id: "fallas", code: "06", name: "Búsqueda de fallas electrónicas", metric: "0.02Ω GND · 85%", pct: 85, wave: "0,48 35,30 70,66 105,22 140,74 175,48 250,48 285,26 320,70 355,48 400,48", measure: "Continuidad, caídas de tensión y cortos en el arnés." },
        { id: "fluido", code: "07", name: "Téster de fluido electrónico", metric: "PASS 99% · 90%", pct: 90, wave: "0,48 80,44 160,52 240,46 320,50 400,48", measure: "Señal simulada y respuesta del actuador fuera del vehículo." },
        { id: "bobina", code: "08", name: "Prueba de módulo de bobina", metric: "14.2kV · 87%", pct: 87, wave: "0,48 30,8 42,88 54,16 66,76 78,48 160,48 172,10 184,86 196,20 208,74 220,48 320,48 332,12 344,84 356,48 400,48", measure: "Resistencia, disparo del módulo y chispa bajo demanda." }
      ]
    },
    {
      id: "tablero",
      label: "Tablero",
      tests: [
        { id: "tablero", code: "09", name: "Reparación de tablero electrónico", metric: "CAN OK · 84%", pct: 84, wave: "0,48 55,22 110,74 165,28 220,70 275,32 330,66 400,48", measure: "Alimentación, agujas, testigos e iluminación del clúster." }
      ]
    }
  ]
};

const state = {
  symptomId: lab.symptoms[0].id,
  benchId: lab.symptoms[0].bench,
  clientMode: "particular"
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const modeLabel = () => (state.clientMode === "flota" ? "Flota / Empresa" : "Particular (1 unidad)");

const waLink = (text) =>
  `https://wa.me/${lab.phone}?text=${encodeURIComponent(`${text} Perfil: ${modeLabel()}.`)}`;
const esc = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const getSymptom = () => lab.symptoms.find((s) => s.id === state.symptomId);
const getBench = () => lab.benches.find((b) => b.id === state.benchId);

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function renderSymptoms() {
  const root = document.getElementById("symptom-options");
  if (!root) return;

  root.innerHTML = lab.symptoms.map((item, idx) => `
    <label class="choice">
      <input type="radio" name="symptom" value="${item.id}" ${idx === 0 ? "checked" : ""}>
      <span>${esc(item.label)}</span>
    </label>
  `).join("");
}

function renderTabs() {
  const root = document.getElementById("bench-tabs");
  if (!root) return;

  root.innerHTML = lab.benches.map((bench) => `
    <button class="tab" type="button" role="tab" id="tab-${bench.id}" data-bench="${bench.id}" aria-controls="bench-panel" aria-selected="false" tabindex="-1">
      ${esc(bench.label)}
    </button>
  `).join("");
}

function syncTabs() {
  document.querySelectorAll("[data-bench]").forEach((tab) => {
    const active = tab.dataset.bench === state.benchId;
    tab.setAttribute("aria-selected", String(active));
    tab.classList.toggle("is-active", active);
    tab.tabIndex = active ? 0 : -1;
  });
}

function animateLevel(level) {
  const fill = document.getElementById("gauge-fill") || document.getElementById("meterBar");
  if (!fill) return;

  if (reducedMotion) {
    fill.style.setProperty("--level", `${level}%`);
    fill.style.width = `${level}%`;
    return;
  }

  fill.style.setProperty("--level", "0%");
  fill.style.width = "0%";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fill.style.setProperty("--level", `${level}%`);
      fill.style.width = `${level}%`;
    });
  });
}

function applyScope(serviceOrSymptom) {
  setText("meter-label", serviceOrSymptom.name || serviceOrSymptom.label);
  setText("meter-readout", serviceOrSymptom.metric);

  const trace = document.getElementById("scope-trace");
  if (trace && serviceOrSymptom.wave) {
    trace.setAttribute("points", serviceOrSymptom.wave);
  }

  const pct = serviceOrSymptom.pct ?? serviceOrSymptom.level;
  animateLevel(pct);

  const marker = document.getElementById("range-marker");
  const summary = document.getElementById("range-summary");
  if (marker) marker.style.left = `${Math.max(4, Math.min(96, pct))}%`;
  if (summary) {
    summary.textContent = pct >= 75
      ? `${pct}% · Dentro de ventana demo`
      : `${pct}% · Requiere verificación en banco`;
  }
}

function paintStatus(symptom) {
  setText("bench-status", `${symptom.readout} · lectura de demostración`);

  const result = document.getElementById("symptom-result");
  if (result) {
    result.innerHTML = `<strong>${esc(symptom.label)}</strong><span>${esc(symptom.summary)}</span>`;
  }
}

function triggerSweep() {
  if (reducedMotion) return;
  const screen = document.getElementById("bench-screen");
  if (!screen) return;

  screen.classList.remove("is-scanning");
  void screen.offsetWidth;
  screen.classList.add("is-scanning");
}

function paintPanel(focusService = null) {
  const symptom = getSymptom();
  const bench = getBench();
  const panel = document.getElementById("bench-panel");
  if (!bench || !panel) return;

  panel.innerHTML = bench.tests.map((test) => {
    const recommended = test.id === symptom.focus && bench.id === symptom.bench;
    const msg = `Hola, quiero agendar: ${test.name}. Síntoma: ${symptom.label}.`;
    return `
      <article class="test bench-card${recommended ? " is-recommended" : ""}">
        <div>
          <p class="test-code">${test.code} · ${esc(test.metric)}</p>
          <h3>${esc(test.name)}</h3>
          ${recommended ? '<p class="tag">Recomendada</p>' : ""}
          <p><span class="measure-label">Mide</span> ${esc(test.measure)}</p>
        </div>
        <a class="cta quote-link" href="${waLink(msg)}" target="_blank" rel="noopener noreferrer">
          Agendar esta prueba <span class="arrow" aria-hidden="true">→</span>
        </a>
      </article>
    `;
  }).join("");

  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", `tab-${bench.id}`);
  panel.classList.remove("panel-in");
  void panel.offsetWidth;
  panel.classList.add("panel-in");

  syncTabs();

  const activeTest = focusService
    || bench.tests.find((t) => t.id === symptom.focus)
    || bench.tests[0];
  applyScope(activeTest);
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const allTests = lab.benches.flatMap((b) => b.tests);
  grid.innerHTML = allTests.map((t) => `
    <article class="service-card reveal-item">
      <span class="service-num">${t.code}</span>
      <h3>${esc(t.name)}</h3>
      <p>${esc(t.measure)}</p>
    </article>
  `).join("");
}

function selectSymptom(id, fromUser) {
  const symptom = lab.symptoms.find((s) => s.id === id) || lab.symptoms[0];
  state.symptomId = symptom.id;
  state.benchId = symptom.bench;

  const radio = document.querySelector(`input[name="symptom"][value="${symptom.id}"]`);
  if (radio) radio.checked = true;

  paintStatus(symptom);
  const focused = lab.benches
    .find((b) => b.id === symptom.bench)
    ?.tests.find((t) => t.id === symptom.focus) || null;

  paintPanel(focused);
  if (fromUser) triggerSweep();
}

function selectBench(id) {
  if (!lab.benches.some((b) => b.id === id)) return;
  state.benchId = id;
  paintPanel();
  triggerSweep();
}

function bindEvents() {
  const tabs = document.getElementById("bench-tabs");
  if (tabs) {
    tabs.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-bench]");
      if (tab) selectBench(tab.dataset.bench);
      function buildFichaTexto() {
  const symptom = getSymptom();
  const bench = getBench();
  const recommended = bench?.tests.find((t) => t.id === symptom.focus) || bench?.tests[0];
  const fecha = new Date().toLocaleDateString("es-PE");

  return [
    "ELECTRÓNICA AUTOMOTRIZ ROJAS — FICHA DEMO",
    `Fecha: ${fecha} | Perfil: ${modeLabel()}`,
    `Síntoma: ${symptom.label}`,
    `Área: ${bench ? bench.label : ""}`,
    `Prueba sugerida: ${recommended ? `${recommended.code} ${recommended.name}` : ""}`,
    "Sede: Av. San Ildefonso N° 194, Chincha Alta, Ica"
  ].join("\n");
}

function bindLabTools() {
  const switchRoot = document.querySelector(".mode-switch");
  const feedback = document.getElementById("copy-feedback");

  if (switchRoot) {
    switchRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mode]");
      if (!btn) return;
      state.clientMode = btn.dataset.mode;
      switchRoot.querySelectorAll("[data-mode]").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      paintPanel();
      document.querySelectorAll("[data-wa]").forEach((link) => {
        link.href = waLink(link.dataset.wa);
      });
    });
  }

  const copyBtn = document.getElementById("copy-summary");
  if (copyBtn && feedback) {
    copyBtn.addEventListener("click", async () => {
      const text = buildFichaTexto();
      try {
        await navigator.clipboard.writeText(text);
        feedback.textContent = "Ficha copiada al portapapeles para pegar en WhatsApp o nota interna.";
      } catch {
        feedback.textContent = "No se pudo copiar automáticamente; usa Imprimir / PDF.";
      }
    });
  }

  const printBtn = document.getElementById("print-summary");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
}
    });

    tabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const buttons = [...tabs.querySelectorAll("[data-bench]")];
      const idx = buttons.findIndex((b) => b.dataset.bench === state.benchId);
      const step = e.key === "ArrowRight" ? 1 : -1;
      const next = buttons[(idx + step + buttons.length) % buttons.length];
      next.focus();
      selectBench(next.dataset.bench);
      e.preventDefault();
    });
  }

  const form = document.getElementById("symptom-form");
  if (form) {
    form.addEventListener("change", (e) => {
      if (e.target.name === "symptom") selectSymptom(e.target.value, true);
    });
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Cerrar" : "Menú";
    });

    nav.addEventListener("click", (e) => {
      if (!e.target.closest("a")) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menú";
    });
  }

  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = waLink(link.dataset.wa);
  });
}

function bindScrollAndReveal() {
  const meter = document.getElementById("scrollMeter");
  if (meter) {
    const syncScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      meter.style.width = scrollable > 0 ? `${(window.scrollY / scrollable) * 100}%` : "0%";
    };
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();
  }

  const nodes = [...document.querySelectorAll(".reveal, .reveal-item")];
  if (reducedMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => entry.target.classList.add("is-visible"), idx * 60);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  nodes.forEach((el) => observer.observe(el));
}

renderSymptoms();
renderTabs();
renderCatalog();
bindEvents();
bindScrollAndReveal();
selectSymptom(state.symptomId, false);