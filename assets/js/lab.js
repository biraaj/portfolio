/* ==========================================================================
   Biraaj Rout — Bento-Grid AI Lab Interactive Controller
   ========================================================================== */

(() => {
  // Set to `true` when you are ready to publish the Posts, News & Thoughts section.
  // You can also preview it anytime by adding ?preview=thoughts to the URL.
  const SHOW_THOUGHTS_SECTION = false;

  const BIBTEX_MAP = {
    iclr2027: `@inproceedings{rout2027not,\n  title={Not All Latents Are Equal: Importance-weighted Latent Graph Generation},\n  author={Rout, Biraaj and Revolinsky, Jay and Liu, Han and Shomer, Harry},\n  booktitle={International Conference on Learning Representations (ICLR)},\n  year={2027}\n}`,
    dualvq2025: `@article{boodaghimalidarreh2025dual,\n  title={Dual Codebook VQ: Enhanced Image Reconstruction with Reduced Codebook Size},\n  author={BoodaghiMalidarreh, Parisa and Saurav, Jillur Rahman and Rout, Biraaj and others},\n  journal={arXiv preprint},\n  year={2025}\n}`,
    ijms2025: `@article{malidarreh2025machine,\n  title={Machine Learning-Driven Prediction of Spatiotemporal Dynamics of Active Nuclei During Drosophila Embryogenesis},\n  author={Malidarreh, Parisa Boodaghi and Borad, Priyanshi and Rout, Biraaj and others},\n  journal={International Journal of Molecular Sciences},\n  volume={26},\n  number={21},\n  pages={10338},\n  year={2025}\n}`,
    cells2024: `@article{fenelon2024suh,\n  title={Su(H) Modulates Enhancer Transcriptional Bursting in Prelude to Gastrulation},\n  author={Fenelon, Kelli D. and Borad, Priyanshi and Rout, Biraaj and others},\n  journal={Cells},\n  volume={13},\n  number={21},\n  pages={1759},\n  year={2024},\n  note={Co-first author}\n}`,
    f10002023: `@article{robben2023state,\n  title={The state of applying artificial intelligence to tissue imaging for cancer research and early detection},\n  author={Robben, M. and Hajighasemi, A. and Nasr, M. S. and Rout, Biraaj and others},\n  journal={F1000Research},\n  volume={12},\n  pages={1436},\n  year={2023}\n}`
  };

  const toastEl = document.getElementById('lab-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  async function copyText(text, label = 'Copied to clipboard') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(label);
    }
  }

  // 1. Bento Card Mouse-Follow Spotlight
  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  // 2. Staged Posts, News & Thoughts Visibility
  const thoughtsSection = document.getElementById('thoughts-section');
  const urlParams = new URLSearchParams(window.location.search);
  const previewThoughts = urlParams.get('preview') === 'thoughts';

  function setThoughtsVisible(visible) {
    if (!thoughtsSection) return;
    thoughtsSection.hidden = !visible;
  }

  setThoughtsVisible(SHOW_THOUGHTS_SECTION || previewThoughts);

  // 3. Publication Topic Filter
  const pubFilterBtns = document.querySelectorAll('[data-pub-filter]');
  const pubItems = document.querySelectorAll('.pub-item');

  pubFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.pubFilter;
      pubFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      pubItems.forEach((item) => {
        const tags = (item.dataset.tags || '').split(',');
        const show = filter === 'all' || tags.includes(filter);
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 4. BibTeX Modal
  const bibModal = document.getElementById('bib-modal');
  const bibContent = document.getElementById('bib-content');
  const bibCopyBtn = document.getElementById('bib-copy-btn');
  let activeBibText = '';

  document.querySelectorAll('[data-bib]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.bib;
      activeBibText = BIBTEX_MAP[key] || '';
      if (bibContent) bibContent.textContent = activeBibText;
      if (bibModal) bibModal.classList.add('open');
    });
  });

  if (bibCopyBtn) {
    bibCopyBtn.addEventListener('click', () => {
      if (activeBibText) copyText(activeBibText, 'BibTeX copied to clipboard');
    });
  }

  // 5. Experience / Education / Service Tabs
  const tabBtns = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tabTarget;
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      tabPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });

  // 6. Skill Stack Filter
  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillTags = document.querySelectorAll('.skill-tag');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.skillFilter;
      skillFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      skillTags.forEach((tag) => {
        if (cat === 'all') {
          tag.classList.remove('highlight', 'dimmed');
        } else if (tag.dataset.cat === cat) {
          tag.classList.add('highlight');
          tag.classList.remove('dimmed');
        } else {
          tag.classList.remove('highlight');
          tag.classList.add('dimmed');
        }
      });
    });
  });

  // 7. Copy Email Action
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText('biraaj.ca@gmail.com', 'Email copied: biraaj.ca@gmail.com');
    });
  });

  // 8. Command Palette (Ctrl+K / Cmd+K)
  const cmdModal = document.getElementById('cmd-modal');
  const cmdOpenBtn = document.getElementById('cmd-open-btn');
  const cmdInput = document.getElementById('cmd-input');
  const cmdItems = document.querySelectorAll('.cmd-item');

  function openCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.add('open');
    if (cmdInput) {
      cmdInput.value = '';
      filterCmdItems('');
      setTimeout(() => cmdInput.focus(), 40);
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
  }

  function filterCmdItems(query) {
    const q = query.trim().toLowerCase();
    function highlightJumpTarget(el) {
    if (!el) return;
    el.classList.remove('jump-highlight');
    void el.offsetWidth;
    el.classList.add('jump-highlight');
    setTimeout(() => el.classList.remove('jump-highlight'), 1550);
  }

  document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetSelector = link.getAttribute('href');
      const el = targetSelector ? document.querySelector(targetSelector) : null;
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', targetSelector);
        highlightJumpTarget(el);
      }
    });
  });

  if (window.location.hash) {
    const initialTarget = document.querySelector(window.location.hash);
    if (initialTarget) {
      setTimeout(() => highlightJumpTarget(initialTarget), 200);
    }
  }

  cmdItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? 'flex' : 'none';
    });
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmdPalette);
  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => filterCmdItems(e.target.value));
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.classList.contains('open')) {
        closeAllModals();
      } else {
        openCmdPalette();
      }
    } else if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  function highlightJumpTarget(el) {
    if (!el) return;
    el.classList.remove('jump-highlight');
    void el.offsetWidth;
    el.classList.add('jump-highlight');
    setTimeout(() => el.classList.remove('jump-highlight'), 1550);
  }

  document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetSelector = link.getAttribute('href');
      const el = targetSelector ? document.querySelector(targetSelector) : null;
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', targetSelector);
        highlightJumpTarget(el);
      }
    });
  });

  if (window.location.hash) {
    const initialTarget = document.querySelector(window.location.hash);
    if (initialTarget) {
      setTimeout(() => highlightJumpTarget(initialTarget), 200);
    }
  }

  cmdItems.forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.dataset.cmdAction;
      closeAllModals();

      if (action === 'copy-email') {
        copyText('biraaj.ca@gmail.com', 'Email copied: biraaj.ca@gmail.com');
      } else if (action === 'toggle-thoughts') {
        const nextState = thoughtsSection ? thoughtsSection.hidden : false;
        setThoughtsVisible(nextState);
        if (nextState && thoughtsSection) {
          thoughtsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast('Previewing staged Posts, News & Thoughts');
        } else {
          showToast('Posts, News & Thoughts hidden');
        }
      } else if (action && action.startsWith('#')) {
        const el = document.querySelector(action);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          highlightJumpTarget(el);
        }
      } else if (action === 'resume') {
        window.location.href = 'resume.html';
      }
    });
  });

  // 9. Interactive Research Knowledge Graph
  const kgCanvas = document.getElementById('kg-canvas');
  if (kgCanvas) {
    const ctx = kgCanvas.getContext('2d');
    const kgBadge = document.getElementById('kg-badge');
    const kgTitle = document.getElementById('kg-title');
    const kgMeta = document.getElementById('kg-meta');
    const kgDesc = document.getElementById('kg-desc');
    const kgNeighbors = document.getElementById('kg-neighbors');
    const kgActions = document.getElementById('kg-actions');
    const yearBtns = document.querySelectorAll('[data-kg-year]');
    const playBtn = document.getElementById('kg-play-btn');

    const KG_NODES = [
      // Career & Internship Nodes (Historical 2018 - 2025)
      {
        id: 'job-libre',
        type: 'career',
        label: 'Libre Intern ’18',
        fullTitle: 'Software Engineering Intern — Libre Wireless Technologies',
        year: 2018,
        meta: 'Jan 2018 – May 2018 · Bangalore, India',
        desc: 'Integrated Amazon Alexa C++ SDK into embedded soundbars and smart lights, performing systems research and C++ implementation.',
        x: -460, y: -90
      },
      {
        id: 'job-deepcompute',
        type: 'career',
        label: 'Deepcompute ’18–19',
        fullTitle: 'Associate Software Engineer — Deepcompute Software',
        year: 2018,
        meta: 'Aug 2018 – Aug 2019 · Bangalore, India',
        desc: 'Built end-to-end ML entity extraction and phrase generation pipelines for clinical trials using Apache Airflow and Django, cutting manual crawling by ~80%.',
        x: -395, y: 55
      },
      {
        id: 'job-muvi',
        type: 'career',
        label: 'Muvi SE ’20–22',
        fullTitle: 'Software Engineer — Muvi Entertainment',
        year: 2020,
        meta: 'May 2020 – Jul 2022 · Bhubaneswar, India',
        desc: 'Built automated AWS EC2 Nginx RTMP live-streaming provisioning (50% faster launch), Vue.js frontend, WebRTC mesh conferencing, and DL stream analytics in Elasticsearch/Kibana.',
        x: -340, y: -115
      },
      {
        id: 'edu-ms',
        type: 'career',
        label: 'M.S. CS ’22–24',
        fullTitle: 'M.S. in Computer Science — UT Arlington',
        year: 2022,
        meta: 'Aug 2022 – May 2024 · GPA: 3.86/4.0 · Dr. Jacob Luber',
        desc: 'Master of Science in Computer Science at The University of Texas at Arlington focusing on AI & Bioinformatics.',
        x: -275, y: -55
      },
      {
        id: 'job-gra',
        type: 'career',
        label: 'UTA GRA ’23–25',
        fullTitle: 'Graduate Research Assistant — UT Arlington (Dr. Jacob Luber)',
        year: 2023,
        meta: 'May 2023 – Aug 2025 · Arlington, TX',
        desc: 'Built H&E-to-IHC virtual staining (GAN/Diffusion), limited-context LLM protein sequence prediction, CODEX spatial proteomics segmentation, and Sog-D XGBoost models.',
        x: -225, y: 15
      },
      {
        id: 'edu-phd',
        type: 'career',
        label: 'Ph.D. CS ’24–Now',
        fullTitle: 'Ph.D. in Computer Science — UT Arlington',
        year: 2024,
        meta: 'Aug 2024 – Present · GPA: 3.86/4.0 · Dr. Aboulnaga & Dr. Shomer',
        desc: 'Doctoral research at UT Arlington focused on Graph Foundational Models, Latent Graph Generation, Medical AI, LLMs, and AI Agents.',
        x: 95, y: 58
      },

      // Expertise Nodes
      {
        id: 'exp-med',
        type: 'expertise',
        label: 'Medical AI',
        fullTitle: 'Medical AI & Digital Pathology',
        year: 2023,
        meta: '2023 – Present · H&E-to-IHC, CODEX, Cancer Imaging',
        desc: 'Applying GANs, Diffusion models, and deep segmentation to histopathology, virtual staining, and spatial proteomics (CODEX).',
        x: -165, y: -115
      },
      {
        id: 'exp-bio',
        type: 'expertise',
        label: 'Bioinformatics',
        fullTitle: 'Bioinformatics & Gene Dynamics',
        year: 2023,
        meta: '2023 – 2025 · Drosophila & Protein Modeling',
        desc: 'Predictive modeling of spatiotemporal gene expression, transcriptional bursting, and limited-context protein sequence prediction.',
        x: -200, y: 80
      },
      {
        id: 'exp-vq',
        type: 'expertise',
        label: 'Vision & VQ',
        fullTitle: 'Computer Vision & Vector Quantization',
        year: 2025,
        meta: '2025 · Generative Image Representation',
        desc: 'Dual codebook vector quantization separating global structure and local texture for high-fidelity, compact image reconstruction.',
        x: 0, y: -130
      },
      {
        id: 'exp-llm',
        type: 'expertise',
        label: 'LLMs & Agents',
        fullTitle: 'LLMs & Agentic AI',
        year: 2026,
        meta: '2024 – Present · Reasoning & Autonomous Workflows',
        desc: 'Improving reasoning methodology and accuracy in state-of-the-art LLMs, protein language modeling, and agentic pipelines.',
        x: 165, y: -85
      },
      {
        id: 'exp-gfm',
        type: 'expertise',
        label: 'Graph Foundational Models',
        fullTitle: 'Graph Foundational Models',
        year: 2026,
        meta: '2024 – Present · UT Arlington Ph.D. Research',
        desc: 'Building scalable graph foundational models for molecular and synthetic graph generation beyond single-dataset limits.',
        x: 215, y: 10
      },
      {
        id: 'exp-lgd',
        type: 'expertise',
        label: 'Latent Graph Generation',
        fullTitle: 'Latent Graph Generation',
        year: 2027,
        meta: '2025 – 2027 · Importance-Weighted Latents',
        desc: 'Perturbing noise prior to latent conversion and weighting latent dimensions by decoder Jacobian importance to preserve discrete graph topology.',
        x: 20, y: 120
      },

      // Publication Nodes
      {
        id: 'pub-2023',
        type: 'pub',
        label: 'F1000Research ’23',
        fullTitle: 'The state of applying artificial intelligence to tissue imaging for cancer research and early detection',
        year: 2023,
        meta: 'F1000Research (2023) · 12:1436',
        desc: 'Reviews how ML transforms cancer histopathology across classification, segmentation, regression, generation, and compression.',
        paperUrl: 'https://f1000research.com/articles/12-1436',
        bibKey: 'f10002023',
        x: -280, y: -15
      },
      {
        id: 'pub-2024',
        type: 'pub',
        label: 'Cells ’24 (Co-First)',
        fullTitle: 'Su(H) Modulates Enhancer Transcriptional Bursting in Prelude to Gastrulation',
        year: 2024,
        meta: 'Cells (MDPI, 2024) · Co-First Author',
        desc: 'Investigates how Su(H) occupancy regulates transcriptional bursting and dorsal vs. ventral enhancer activity in Drosophila.',
        paperUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11545809/',
        bibKey: 'cells2024',
        x: -115, y: 140
      },
      {
        id: 'pub-2025-bio',
        type: 'pub',
        label: 'IJMS ’25',
        fullTitle: 'Machine Learning-Driven Prediction of Spatiotemporal Dynamics of Active Nuclei During Drosophila Embryogenesis',
        year: 2025,
        meta: 'International Journal of Molecular Sciences (2025)',
        desc: 'Develops an ML pipeline to classify active nuclei and forecast spatiotemporal sogD gene expression dynamics during NC14.',
        paperUrl: 'https://www.mdpi.com/1422-0067/26/21/10338',
        bibKey: 'ijms2025',
        x: -85, y: 15
      },
      {
        id: 'pub-2025-vq',
        type: 'pub',
        label: 'Dual Codebook VQ ’25',
        fullTitle: 'Dual Codebook VQ: Enhanced Image Reconstruction with Reduced Codebook Size',
        year: 2025,
        meta: 'arXiv Preprint (arXiv:2503.10832, 2025)',
        desc: 'Partitions visual representations into global-structure and local-texture codebooks to boost FID with smaller codebooks.',
        paperUrl: 'https://arxiv.org/pdf/2503.10832',
        bibKey: 'dualvq2025',
        x: -20, y: -45
      },
      {
        id: 'pub-2026-llm',
        type: 'pub',
        label: 'NeurIPS ’26 & LLMs',
        fullTitle: 'LLM Reasoning, Agentic AI & NeurIPS 2026 Reviewing',
        year: 2026,
        meta: '2026 · UTA Research & Peer Review',
        desc: 'Advancing LLM reasoning methodology, agentic workflows, and Graph Foundational Models while serving as a Reviewer for NeurIPS 2026.',
        x: 95, y: -15
      },
      {
        id: 'pub-2027-iclr',
        type: 'pub',
        label: 'ICLR ’27 (First)',
        fullTitle: 'Not All Latents Are Equal: Importance-weighted Latent Graph Generation',
        year: 2027,
        meta: 'ICLR 2027 · First Author',
        desc: 'Introduces Latent Importance Reweighting (LIR) using the decoder Jacobian to weight latent units by structural reconstruction impact.',
        paperUrl: 'https://arxiv.org/pdf/2611.08788',
        bibKey: 'iclr2027',
        x: 195, y: 112
      }
    ];

    const KG_EDGES = [
      // Career & Academic Progression
      ['job-libre', 'job-deepcompute'],
      ['job-deepcompute', 'job-muvi'],
      ['job-deepcompute', 'exp-llm'],
      ['job-deepcompute', 'exp-med'],
      ['job-muvi', 'edu-ms'],
      ['edu-ms', 'job-gra'],
      ['edu-ms', 'edu-phd'],
      ['edu-ms', 'exp-bio'],
      ['job-gra', 'exp-med'],
      ['job-gra', 'exp-bio'],
      ['job-gra', 'exp-llm'],
      ['job-gra', 'pub-2023'],
      ['edu-phd', 'exp-gfm'],
      ['edu-phd', 'exp-lgd'],
      ['edu-phd', 'exp-llm'],
      ['edu-phd', 'pub-2027-iclr'],
      // Expertise <-> Publication links
      ['pub-2023', 'exp-med'],
      ['pub-2024', 'exp-bio'],
      ['pub-2025-bio', 'exp-bio'],
      ['pub-2025-bio', 'exp-med'],
      ['pub-2025-vq', 'exp-vq'],
      ['pub-2025-vq', 'exp-med'],
      ['pub-2026-llm', 'exp-llm'],
      ['pub-2026-llm', 'exp-gfm'],
      ['pub-2027-iclr', 'exp-lgd'],
      ['pub-2027-iclr', 'exp-gfm'],
      // Temporal & cross-domain trajectory edges
      ['pub-2023', 'pub-2024'],
      ['pub-2024', 'pub-2025-bio'],
      ['pub-2025-bio', 'pub-2025-vq'],
      ['pub-2025-vq', 'pub-2026-llm'],
      ['pub-2026-llm', 'pub-2027-iclr'],
      ['exp-gfm', 'exp-lgd'],
      ['exp-llm', 'exp-gfm']
    ];

    const nodeMap = new Map(KG_NODES.map((n) => [n.id, { ...n, homeX: n.x, homeY: n.y, vx: 0, vy: 0, alpha: 1, scale: 1 }]));
    let activeYear = 'all';
    let selectedId = 'pub-2027-iclr';
    let hoveredId = null;
    let hoveredLegendType = null;
    // Start centered on the full 2018-2027 research & career manifold (responsive on mobile)
    const initWidth = kgCanvas.getBoundingClientRect().width || 800;
    const baseFitZoom = initWidth < 600 ? Math.max(0.44, Math.min(0.86, initWidth / 820)) : 0.86;
    const basePanX = Math.round(105 * (baseFitZoom / 0.86));
    let panX = basePanX;
    let panY = 0;
    let zoom = baseFitZoom;
    let targetPanX = panX;
    let targetPanY = panY;
    let targetZoom = zoom;
    let draggingNode = null;
    let isPanning = false;
    let dragStart = { x: 0, y: 0 };
    let movedDuringDrag = false;
    let pulsePhase = 0;
    let playTimer = null;

    function getNeighbors(id) {
      const set = new Set();
      KG_EDGES.forEach(([a, b]) => {
        if (a === id) set.add(b);
        if (b === id) set.add(a);
      });
      return set;
    }

    function isNodeVisible(node) {
      if (activeYear === 'all') return true;
      return node.year <= Number(activeYear);
    }

    function selectNode(id) {
      const node = nodeMap.get(id);
      if (!node) return;
      selectedId = id;

      if (kgBadge) {
        const typeLabel = node.type === 'expertise' ? 'EXPERTISE' : node.type === 'career' ? 'ROLE / CAREER' : 'PUBLICATION';
        kgBadge.textContent = `${typeLabel} · ${node.year}`;
        kgBadge.className = `kg-node-badge ${node.type}`;
      }
      if (kgTitle) kgTitle.textContent = node.fullTitle;
      if (kgMeta) kgMeta.textContent = node.meta;
      if (kgDesc) kgDesc.textContent = node.desc;

      if (kgNeighbors) {
        kgNeighbors.innerHTML = '';
        getNeighbors(id).forEach((nid) => {
          const n = nodeMap.get(nid);
          if (!n || !isNodeVisible(n)) return;
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'kg-neighbor-chip';
          chip.textContent = n.label;
          chip.addEventListener('click', () => selectNode(nid));
          kgNeighbors.appendChild(chip);
        });
      }

      if (kgActions) {
        kgActions.innerHTML = '';
        if (node.paperUrl) {
          const a = document.createElement('a');
          a.href = node.paperUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.className = 'mini-btn';
          a.textContent = 'Paper ↗';
          kgActions.appendChild(a);
        }
        if (node.bibKey && BIBTEX_MAP[node.bibKey]) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'mini-btn';
          b.textContent = 'BibTeX';
          b.addEventListener('click', () => {
            activeBibText = BIBTEX_MAP[node.bibKey];
            if (bibContent) bibContent.textContent = activeBibText;
            if (bibModal) bibModal.classList.add('open');
          });
          kgActions.appendChild(b);
        }
      }
    }

    function setYear(year) {
      activeYear = year;
      yearBtns.forEach((b) => b.classList.toggle('active', b.dataset.kgYear === String(year)));
      if (year !== 'all') {
        const matching = Array.from(nodeMap.values()).filter((n) => n.year === Number(year));
        const pubMatch = matching.find((n) => n.type === 'pub') || matching[0];
        if (pubMatch) {
          selectNode(pubMatch.id);
          targetZoom = 1.05;
          targetPanX = -pubMatch.x * targetZoom;
          targetPanY = -pubMatch.y * targetZoom;
        }
      } else {
        const w = kgCanvas.getBoundingClientRect().width || 800;
        const fitZoom = w < 600 ? Math.max(0.44, Math.min(0.86, w / 820)) : 0.78;
        targetZoom = fitZoom;
        targetPanX = Math.round(105 * (fitZoom / 0.86));
        targetPanY = 0;
        selectNode(selectedId);
      }
    }

    yearBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopPlay();
        setYear(btn.dataset.kgYear);
      });
    });

    function stopPlay() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      if (playBtn) {
        playBtn.classList.remove('playing');
        playBtn.textContent = '▶ Play Timeline';
      }
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (playTimer) {
          stopPlay();
          return;
        }
        const years = ['2018', '2020', '2022', '2023', '2024', '2025', '2026', '2027', 'all'];
        let idx = 0;
        playBtn.classList.add('playing');
        playBtn.textContent = '❚❚ Pause';
        setYear(years[idx]);
        playTimer = setInterval(() => {
          idx += 1;
          if (idx >= years.length) {
            stopPlay();
            return;
          }
          setYear(years[idx]);
        }, 2200);
      });
    }

    document.getElementById('kg-zoom-in')?.addEventListener('click', () => {
      targetZoom = Math.min(1.9, targetZoom + 0.18);
    });
    document.getElementById('kg-zoom-out')?.addEventListener('click', () => {
      targetZoom = Math.max(0.5, targetZoom - 0.18);
    });
    document.getElementById('kg-reset')?.addEventListener('click', () => {
      stopPlay();
      setYear('all');
    });

    function resizeCanvas() {
      const rect = kgCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (kgCanvas.width !== targetW || kgCanvas.height !== targetH) {
        kgCanvas.width = targetW;
        kgCanvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function screenToWorld(sx, sy) {
      const rect = kgCanvas.getBoundingClientRect();
      return {
        x: (sx - rect.width / 2 - panX) / zoom,
        y: (sy - rect.height / 2 - panY) / zoom
      };
    }

    function findNodeAt(wx, wy) {
      const list = Array.from(nodeMap.values()).reverse();
      for (const n of list) {
        if (!isNodeVisible(n)) continue;
        const r = n.type === 'expertise' ? 20 : 16;
        if (Math.hypot(wx - n.x, wy - n.y) <= r + 8) return n;
      }
      return null;
    }

    let lastTouchTime = 0;

    kgCanvas.addEventListener('mousedown', (e) => {
      if (Date.now() - lastTouchTime < 600) return;
      const rect = kgCanvas.getBoundingClientRect();
      const w = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
      const hit = findNodeAt(w.x, w.y);
      movedDuringDrag = false;
      dragStart = { x: e.clientX, y: e.clientY };
      if (hit) {
        draggingNode = hit;
      } else {
        isPanning = true;
      }
      kgCanvas.classList.add('dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (Date.now() - lastTouchTime < 600) return;
      const rect = kgCanvas.getBoundingClientRect();
      if (draggingNode) {
        if (Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y) > 3) movedDuringDrag = true;
        const w = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
        draggingNode.x = w.x;
        draggingNode.y = w.y;
        draggingNode.vx = 0;
        draggingNode.vy = 0;
      } else if (isPanning) {
        if (Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y) > 3) movedDuringDrag = true;
        panX += e.clientX - dragStart.x;
        panY += e.clientY - dragStart.y;
        targetPanX = panX;
        targetPanY = panY;
        dragStart = { x: e.clientX, y: e.clientY };
      } else if (e.target === kgCanvas) {
        const w = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
        const hit = findNodeAt(w.x, w.y);
        hoveredId = hit ? hit.id : null;
        kgCanvas.style.cursor = hit ? 'pointer' : 'grab';
      }
    });

    window.addEventListener('mouseup', () => {
      if (Date.now() - lastTouchTime < 600) return;
      if (draggingNode && !movedDuringDrag) {
        selectNode(draggingNode.id);
      }
      draggingNode = null;
      isPanning = false;
      kgCanvas.classList.remove('dragging');
    });

    kgCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.08 : 0.08;
      targetZoom = Math.min(1.9, Math.max(0.4, targetZoom + delta));
    }, { passive: false });

    // Mobile Touch Support (allows vertical page scroll while supporting tap, node drag, horizontal pan & pinch zoom)
    let touchMode = null; // 'node' | 'pan-h' | 'pinch' | null
    let lastTouchDist = 0;
    let lastTouchMid = null;
    let touchStartPos = null;

    kgCanvas.addEventListener('touchstart', (e) => {
      lastTouchTime = Date.now();
      const rect = kgCanvas.getBoundingClientRect();
      if (e.touches.length === 2) {
        e.preventDefault();
        touchMode = 'pinch';
        draggingNode = null;
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        lastTouchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        lastTouchMid = { x: (t0.clientX + t1.clientX) / 2, y: (t0.clientY + t1.clientY) / 2 };
      } else if (e.touches.length === 1) {
        const t = e.touches[0];
        touchStartPos = { x: t.clientX, y: t.clientY };
        dragStart = { x: t.clientX, y: t.clientY };
        movedDuringDrag = false;
        const w = screenToWorld(t.clientX - rect.left, t.clientY - rect.top);
        const hit = findNodeAt(w.x, w.y);
        if (hit) {
          e.preventDefault();
          draggingNode = hit;
          touchMode = 'node';
        } else {
          touchMode = null;
        }
      }
    }, { passive: false });

    kgCanvas.addEventListener('touchmove', (e) => {
      const rect = kgCanvas.getBoundingClientRect();
      if (e.touches.length === 2 && touchMode === 'pinch') {
        e.preventDefault();
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        const mid = { x: (t0.clientX + t1.clientX) / 2, y: (t0.clientY + t1.clientY) / 2 };
        if (lastTouchDist > 0) {
          const scaleDelta = (dist - lastTouchDist) * 0.004;
          zoom = Math.min(1.9, Math.max(0.4, zoom + scaleDelta));
          targetZoom = zoom;
        }
        if (lastTouchMid) {
          panX += mid.x - lastTouchMid.x;
          panY += mid.y - lastTouchMid.y;
          targetPanX = panX;
          targetPanY = panY;
        }
        lastTouchDist = dist;
        lastTouchMid = mid;
      } else if (e.touches.length === 1) {
        const t = e.touches[0];
        if (touchMode === 'node' && draggingNode) {
          e.preventDefault();
          if (Math.hypot(t.clientX - touchStartPos.x, t.clientY - touchStartPos.y) > 4) {
            movedDuringDrag = true;
          }
          const w = screenToWorld(t.clientX - rect.left, t.clientY - rect.top);
          draggingNode.x = w.x;
          draggingNode.y = w.y;
          draggingNode.vx = 0;
          draggingNode.vy = 0;
        } else if (touchStartPos) {
          const dx = t.clientX - touchStartPos.x;
          const dy = t.clientY - touchStartPos.y;
          // Only hijack gesture for horizontal pan; vertical swipe scrolls page smoothly
          if (!touchMode && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            touchMode = 'pan-h';
          }
          if (touchMode === 'pan-h') {
            e.preventDefault();
            panX += t.clientX - dragStart.x;
            targetPanX = panX;
            dragStart = { x: t.clientX, y: t.clientY };
          }
        }
      }
    }, { passive: false });

    function endTouch() {
      lastTouchTime = Date.now();
      if (touchMode === 'node' && draggingNode && !movedDuringDrag) {
        selectNode(draggingNode.id);
      }
      draggingNode = null;
      touchMode = null;
      touchStartPos = null;
      lastTouchDist = 0;
      lastTouchMid = null;
    }

    kgCanvas.addEventListener('touchend', endTouch);
    kgCanvas.addEventListener('touchcancel', endTouch);

    function stepPhysics() {
      const nodes = Array.from(nodeMap.values());
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const targetAlpha = isNodeVisible(a) ? 1 : 0.08;
        a.alpha += (targetAlpha - a.alpha) * 0.12;
        if (a === draggingNode) continue;

        // Gentle spring back to chronological home anchor (prevents timeline collapse)
        a.vx += (a.homeX - a.x) * 0.008;
        a.vy += (a.homeY - a.y) * 0.008;

        // Node-node repulsion
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 115) {
            const force = (115 - dist) * 0.0025;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            a.vx += fx;
            a.vy += fy;
            if (b !== draggingNode) {
              b.vx -= fx;
              b.vy -= fy;
            }
          }
        }
      }

      // Soft spring along edges
      KG_EDGES.forEach(([idA, idB]) => {
        const a = nodeMap.get(idA);
        const b = nodeMap.get(idB);
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const target = 135;
        const force = (dist - target) * 0.0005;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        if (a !== draggingNode) { a.vx += fx; a.vy += fy; }
        if (b !== draggingNode) { b.vx -= fx; b.vy -= fy; }
      });

      nodes.forEach((n) => {
        if (n === draggingNode) return;
        n.vx *= 0.88;
        n.vy *= 0.88;
        n.x += n.vx;
        n.y += n.vy;
      });
    }

    document.querySelectorAll('[data-kg-legend]').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        hoveredLegendType = item.dataset.kgLegend;
      });
      item.addEventListener('mouseleave', () => {
        hoveredLegendType = null;
      });
    });

    function drawGraph() {
      const rect = kgCanvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.save();
      ctx.translate(rect.width / 2 + panX, rect.height / 2 + panY);
      ctx.scale(zoom, zoom);

      const focusId = hoveredId || selectedId;
      const focusNeighbors = focusId ? getNeighbors(focusId) : new Set();

      function matchesLegend(n) {
        if (!hoveredLegendType) return false;
        if (hoveredLegendType === 'active-year') {
          return activeYear !== 'all' ? n.year === Number(activeYear) : n.year >= 2026;
        }
        return n.type === hoveredLegendType;
      }

      // Draw edges + animated pulses
      KG_EDGES.forEach(([idA, idB], idx) => {
        const a = nodeMap.get(idA);
        const b = nodeMap.get(idB);
        if (!a || !b) return;
        const visible = isNodeVisible(a) && isNodeVisible(b);
        const legendHot = hoveredLegendType && (matchesLegend(a) || matchesLegend(b));
        const isHot = hoveredLegendType ? legendHot : (focusId && (idA === focusId || idB === focusId));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = isHot ? 1.8 : 1;
        ctx.strokeStyle = !visible
          ? 'rgba(148, 163, 184, 0.05)'
          : hoveredLegendType && !legendHot
          ? 'rgba(148, 163, 184, 0.05)'
          : isHot
          ? 'rgba(56, 189, 248, 0.72)'
          : 'rgba(148, 163, 184, 0.18)';
        ctx.stroke();

        if (visible && isHot) {
          const t = (pulsePhase + idx * 0.17) % 1;
          const px = a.x + (b.x - a.x) * t;
          const py = a.y + (b.y - a.y) * t;
          ctx.beginPath();
          ctx.arc(px, py, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.fill();
        }
      });

      // Draw nodes
      nodeMap.forEach((n) => {
        const visible = isNodeVisible(n);
        const isSelected = n.id === selectedId;
        const isHovered = n.id === hoveredId;
        const isNeighbor = focusNeighbors.has(n.id);
        const isActiveYearNode = activeYear !== 'all' && n.year === Number(activeYear);
        const isLegendMatch = matchesLegend(n);
        const isGreenHighlight = isActiveYearNode || (hoveredLegendType === 'active-year' && isLegendMatch);
        const radius = n.type === 'expertise' ? 14 : 11;

        ctx.save();
        if (hoveredLegendType) {
          ctx.globalAlpha = !visible ? 0.08 : isLegendMatch ? 1 : 0.14;
        } else {
          ctx.globalAlpha = !visible ? 0.12 : focusId && !isSelected && !isHovered && !isNeighbor ? 0.45 : 1;
        }

        // Active year, legend match, or selected halo
        if (visible && (isSelected || isGreenHighlight || isLegendMatch)) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius + 6 + Math.sin(pulsePhase * Math.PI * 2) * 1.5, 0, Math.PI * 2);
          ctx.strokeStyle = isGreenHighlight
            ? 'rgba(16, 185, 129, 0.75)'
            : isLegendMatch && n.type === 'career'
            ? 'rgba(245, 158, 11, 0.7)'
            : isLegendMatch && n.type === 'expertise'
            ? 'rgba(129, 140, 248, 0.7)'
            : 'rgba(56, 189, 248, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Node fill
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isGreenHighlight
          ? '#062c22'
          : n.type === 'expertise'
          ? '#1e1b4b'
          : n.type === 'career'
          ? '#2c1d07'
          : '#0c273b';
        ctx.fill();
        ctx.lineWidth = isSelected || isHovered || isGreenHighlight ? 2.2 : 1.4;
        ctx.strokeStyle = isGreenHighlight
          ? '#10b981'
          : n.type === 'expertise'
          ? '#818cf8'
          : n.type === 'career'
          ? '#f59e0b'
          : '#38bdf8';
        ctx.stroke();

        // Label
        ctx.font = `${isSelected ? '600' : '500'} 11.5px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillStyle = isSelected || isHovered ? '#f8fafc' : '#cbd5e1';
        ctx.fillText(n.label, n.x, n.y + radius + 16);
        ctx.restore();
      });

      ctx.restore();
    }

    function animateGraph() {
      pulsePhase = (pulsePhase + 0.006) % 1;
      if (!isPanning) {
        panX += (targetPanX - panX) * 0.09;
        panY += (targetPanY - panY) * 0.09;
      }
      zoom += (targetZoom - zoom) * 0.1;
      stepPhysics();
      drawGraph();
      requestAnimationFrame(animateGraph);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    selectNode(selectedId);
    animateGraph();
  }

  // 10. Floating Research Assistant Chatbot
  const chatFab = document.getElementById('lab-chat-fab');
  const chatPanel = document.getElementById('lab-chat-panel');
  const chatClose = document.getElementById('lab-chat-close');
  const chatMessages = document.getElementById('lab-chat-messages');
  const chatForm = document.getElementById('lab-chat-form');
  const chatInput = document.getElementById('lab-chat-input');

  const STOP_WORDS = new Set(['what', 'did', 'do', 'does', 'is', 'are', 'was', 'were', 'in', 'at', 'on', 'of', 'the', 'a', 'an', 'for', 'to', 'and', 'or', 'tell', 'me', 'about', 'his', 'her', 'your', 'you', 'biraaj', 'rout', 'how', 'when', 'where', 'who']);

  const CHAT_KB = [
    {
      entities: ['deepcompute', 'clinical', 'airflow', 'bing', 'crawler'],
      keywords: ['associate', 'entity', 'extraction', 'phrase', 'django', 'bangalore'],
      reply: `<strong>Deepcompute Software (Aug 2018 – Aug 2019 · Bangalore):</strong> As Associate Software Engineer, Biraaj built an end-to-end ML entity extraction and phrase generation pipeline for competitive intelligence and clinical trials, created a Python Apache Airflow processing cluster, and built a Django + Bing automated medical crawler that cut manual effort by ~80%.`
    },
    {
      entities: ['muvi', 'rtmp', 'nginx', 'webrtc', 'kibana', 'elasticsearch', 'livestream', 'streaming'],
      keywords: ['ec2', 'aws', 'vue', 'hls', 'dash', 'rtsp', 'stun', 'turn', 'bhubaneswar', 'power performer'],
      reply: `<strong>Muvi Entertainment (May 2020 – Jul 2022 · Bhubaneswar):</strong> As Software Engineer, Biraaj built automated AWS EC2 Nginx RTMP live-streaming provisioning (supporting DVR, HLS, RTSP, DASH) cutting launch time by 50%, developed the Vue.js frontend, researched 10-user WebRTC mesh video conferencing, and analyzed streams with Deep Learning + Elasticsearch/Kibana.`
    },
    {
      entities: ['libre', 'alexa', 'soundbar', 'soundbars', 'smart lights'],
      keywords: ['intern', 'internship', 'c++', 'sdk', 'amazon'],
      reply: `<strong>Libre Wireless Technologies (Jan 2018 – May 2018 · Bangalore):</strong> As Software Engineering Intern, Biraaj worked with a mentor to integrate the Amazon Alexa C++ SDK into embedded soundbars and smart lights.`
    },
    {
      entities: ['gra', 'luber', 'jacob', 'virtual staining', 'h&e', 'ihc', 'codex', 'sog', 'sog-d', 'xgboost'],
      keywords: ['graduate research assistant', 'proteomics', 'segmentation', 'protein', 'drosophila', 'embryogenesis', 'cancer'],
      reply: `<strong>Graduate Research Assistant at UT Arlington (May 2023 – Aug 2025 · Previous Advisor: Dr. Jacob Luber):</strong> Built GAN/Diffusion H&amp;E-to-IHC virtual staining, XGBoost models for <em>Sog-D</em> cell distribution in <em>Drosophila</em> embryogenesis, deep-learning cell segmentation on CODEX spatial proteomics, and limited-context LLM protein sequence prediction.`
    },
    {
      entities: ['iclr', '2027', 'latents', 'lir', 'jacobian', '2611.08788'],
      keywords: ['accepted', 'importance', 'weighted', 'latent', 'graph', 'generation', '12/17/2026', 'first author', 'shomer', 'revolinsky'],
      reply: `<strong>ICLR 2027 (Accepted 12/17/2026):</strong> <em>"Not All Latents Are Equal: Importance-weighted Latent Graph Generation"</em> (First Author). Introduces <strong>Latent Importance Reweighting (LIR)</strong> using the decoder Jacobian to weight latent units by structural reconstruction impact. <a href="https://arxiv.org/pdf/2611.08788" target="_blank" rel="noopener noreferrer">Read Paper ↗</a>`
    },
    {
      entities: ['vq', 'codebook', 'dual', '2503.10832'],
      keywords: ['image', 'reconstruction', 'fid', 'vision', 'arxiv', 'collapse'],
      reply: `<strong>Dual Codebook VQ (arXiv:2503.10832, 2025):</strong> Splits visual representations into global-structure and local-texture codebooks, mitigating codebook collapse and improving FID reconstruction quality with a much smaller codebook. <a href="https://arxiv.org/pdf/2503.10832" target="_blank" rel="noopener noreferrer">Read Paper ↗</a>`
    },
    {
      entities: ['ijms', 'nuclei', 'spatiotemporal', '10338'],
      keywords: ['drosophila', 'embryogenesis', 'sogd', 'molecular', '2025'],
      reply: `<strong>IJMS 2025:</strong> <em>"Machine Learning-Driven Prediction of Spatiotemporal Dynamics of Active Nuclei During Drosophila Embryogenesis"</em> — classifies active nuclei and forecasts <em>sogD</em> gene expression dynamics along the dorsal–ventral axis during NC14. <a href="https://www.mdpi.com/1422-0067/26/21/10338" target="_blank" rel="noopener noreferrer">Read Paper ↗</a>`
    },
    {
      entities: ['cells', 'bursting', 'su(h)', 'gastrulation', '1759'],
      keywords: ['transcriptional', 'enhancer', 'co-first', '2024', 'notch'],
      reply: `<strong>Cells 2024 (Co-First Author):</strong> <em>"Su(H) Modulates Enhancer Transcriptional Bursting in Prelude to Gastrulation"</em> — investigates how Suppressor of Hairless [Su(H)] regulates transcriptional bursting and dorsal vs. ventral enhancer activity. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11545809/" target="_blank" rel="noopener noreferrer">Read Paper ↗</a>`
    },
    {
      entities: ['f1000', 'f1000research', 'tissue imaging', '1436'],
      keywords: ['cancer', 'pathology', 'early detection', 'review', '2023'],
      reply: `<strong>F1000Research 2023:</strong> <em>"The state of applying artificial intelligence to tissue imaging for cancer research and early detection"</em> — reviews AI in cancer pathology across classification, segmentation, regression, generation, and compression. <a href="https://f1000research.com/articles/12-1436" target="_blank" rel="noopener noreferrer">Read Paper ↗</a>`
    },
    {
      entities: ['phd', 'foundational', 'flow matching', 'ashraf', 'aboulnaga', 'harry', 'shomer'],
      keywords: ['current', 'research', 'latent', 'graph', 'generation', 'perturbing', 'discrete', 'advisor', 'co-advisor'],
      reply: `<strong>Ph.D. Research at UT Arlington (Aug 2024 – Present):</strong> Advised by <strong>Dr. Ashraf Aboulnaga</strong> and co-advised by <strong>Dr. Harry Shomer</strong> (GPA 3.86/4.0). Focused on <strong>Graph Foundational Models</strong>, <strong>Latent Graph Generation</strong>, <strong>Flow Matching</strong>, <strong>LLMs</strong>, and <strong>AI Agents</strong>.`
    },
    {
      entities: ['llm', 'llms', 'agent', 'agents', 'agentic', 'in-context'],
      keywords: ['protein', 'reasoning', 'accuracy', 'limited context'],
      reply: `<strong>LLMs &amp; AI Agents:</strong> Worked on predicting full protein sequences from extremely limited context using LLMs, improving reasoning methodology and accuracy in state-of-the-art LLMs, in-context learning, and agentic AI workflows.`
    },
    {
      entities: ['neurips', 'reviewer', 'ta', 'teaching', 'nooyi', 'scholarship', 'award', 'awards'],
      keywords: ['linear algebra', 'networks', 'bioinformatics', 'debugging', 'service', 'honors'],
      reply: `<strong>Service, Teaching &amp; Awards:</strong> Conference Reviewer for <strong>NeurIPS 2026</strong>; Graduate TA at UTA (Linear Algebra, Networks, Bioinformatics); <strong>Nooyi Gift Scholarship</strong> (Fall 2023, Spring 2024), <strong>Muvi Power Performer</strong> (2021, 2022), and 1st Place C-Debugging (DR AIT).`
    },
    {
      entities: ['skills', 'stack', 'cuda', 'pytorch', 'kubernetes', 'docker'],
      keywords: ['python', 'c++', 'aws', 'gcp', 'tools', 'languages', 'frameworks', 'databases'],
      reply: `<strong>Technical Stack:</strong> PyTorch Geometric, PyTorch, Diffusion Models, Flow Matching, Transformers, In-Context Learning, Agentic AI, LoRA, VLM, RL, CUDA, Python, C/C++, AWS, GCP, Kubernetes, Docker, Apache Airflow, MySQL/MongoDB/Redis, and Elasticsearch/Kibana.`
    },
    {
      entities: ['industry', 'jobs', 'experience', 'work', 'career'],
      keywords: ['software engineer', 'company', 'companies'],
      reply: `<strong>Industry Roles:</strong> Software Engineer at <strong>Muvi Entertainment</strong> (2020–2022), Associate Software Engineer at <strong>Deepcompute Software</strong> (2018–2019), and SE Intern at <strong>Libre Wireless Technologies</strong> (2018). Ask about any specific company for details!`
    },
    {
      entities: ['profile', 'bio', 'introduction', 'location', 'arlington', 'resume', 'cv', 'contact', 'email'],
      keywords: ['gpa', 'masters', 'ms', 'uta', 'github', 'linkedin', 'scholar'],
      reply: `<strong>Biraaj Rout</strong> is a Ph.D. Researcher in CS at <strong>UT Arlington</strong> (Arlington, TX; 3.86/4.0 GPA), advised by <strong>Dr. Ashraf Aboulnaga</strong> &amp; co-advised by <strong>Dr. Harry Shomer</strong>. Email: <strong>biraaj.ca@gmail.com</strong> · <a href="resume.html">View Resume ↗</a>`
    }
  ];

  function getBotReply(query) {
    const q = query.toLowerCase().trim();
    const tokens = q.split(/[^a-z0-9&+.-]+/).filter((t) => t && !STOP_WORDS.has(t));
    let best = null;
    let bestScore = 0;

    CHAT_KB.forEach((entry) => {
      let score = 0;
      entry.entities.forEach((ent) => {
        if (q.includes(ent)) score += 10;
      });
      entry.keywords.forEach((kw) => {
        if (q.includes(kw)) score += 3;
      });
      tokens.forEach((tok) => {
        if (entry.entities.some((e) => e.includes(tok))) score += 4;
        if (entry.keywords.some((k) => k.includes(tok))) score += 1.5;
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    if (best && bestScore > 0) return best.reply;
    return `I couldn’t find an exact match for that. Try asking about <strong>Deepcompute</strong>, <strong>Muvi</strong>, <strong>Libre Wireless</strong>, <strong>ICLR 2027</strong>, <strong>Ph.D. research</strong>, <strong>Medical AI</strong>, <strong>skills</strong>, or <strong>awards</strong>.`;
  }

  function appendChatMsg(html, role) {
    if (!chatMessages) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    if (role === 'user') {
      div.textContent = html;
    } else {
      div.innerHTML = html;
    }
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserQuestion(text) {
    const clean = text.trim();
    if (!clean) return;
    appendChatMsg(clean, 'user');
    setTimeout(() => appendChatMsg(getBotReply(clean), 'bot'), 180);
  }

  if (chatFab && chatPanel) {
    chatFab.addEventListener('click', () => {
      chatPanel.classList.toggle('open');
      if (chatPanel.classList.contains('open')) {
        setTimeout(() => chatInput?.focus(), 40);
      }
    });
  }

  chatClose?.addEventListener('click', () => chatPanel?.classList.remove('open'));

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!chatInput) return;
    handleUserQuestion(chatInput.value);
    chatInput.value = '';
  });

  document.querySelectorAll('[data-chat-q]').forEach((chip) => {
    chip.addEventListener('click', () => {
      handleUserQuestion(chip.dataset.chatQ);
    });
  });
})();
