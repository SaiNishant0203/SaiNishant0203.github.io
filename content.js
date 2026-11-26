/*
  ALL SITE CONTENT LIVES HERE.
  To add a paper, news item or project: copy an existing entry, edit it, save, push.

  Inline formatting in any text field:  **bold**   *italic*   [text](url)
  Images go in assets/img/ (about 720 px wide is plenty).
*/

window.SITE = {
  name: "Sai Nishant Pratapani",
  title: "Undergraduate Researcher, Civil Engineering",
  institution: "Indian Institute of Technology (IIT) Hyderabad",
  degree: "B.Tech in Civil Engineering, 2023 to 2027 (expected)",
  photo: "assets/img/photo.jpg",
  email: "nishant.pratapani@gmail.com",

  links: [
    { label: "Email", url: "mailto:nishant.pratapani@gmail.com" },
    // { label: "Google Scholar", url: "https://scholar.google.com/citations?user=XXXX" },
    { label: "GitHub", url: "https://github.com/SaiNishant0203" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sainishantpratapani" },
    { label: "Curriculum Vitae (PDF)", url: "assets/Sai_Nishant_Pratapani_CV.pdf", strong: true },
  ],

  about: [
    "I am a final-year undergraduate in Civil Engineering at the Indian Institute of Technology Hyderabad. My research asks a simple question of transportation models: *when can they be trusted?* I work on uncertainty quantification at the intersection of traffic flow theory and machine learning, including conformal prediction under regime shift, physics-informed models (LWR, ARZ) for traffic state estimation, and the reliability of vision-language models on geospatial data.",
    "At IIT Hyderabad I work with Prof. Shruti Upadhyaya, Prof. Naveen Eluru and Prof. Biswarup Bhattacharyya, and with S. R. Patlolla (NRSC, ISRO). In Spring 2027 I will join Prof. Satish V. Ukkusuri's group at **Purdue University** as a remote research intern, working with Dr. Eunhan Ka on uncertainty quantification for traffic state estimation.",
  ],

  interests: [
    "Uncertainty quantification and conformal prediction",
    "Traffic flow theory and traffic state estimation",
    "Physics-informed and Bayesian machine learning",
    "Trustworthy AI for transport and geospatial data",
  ],

  me: "P. S. Nishant", // highlighted in author lists

  /*
    group: heading the paper is listed under.
    tag: short label shown on the figure.
    booktitle + year: used to build the BibTeX entry (leave booktitle out to hide BibTeX).
    links: any of pdf, arxiv, doi, poster, slides, code.
  */
  publications: [
    {
      group: "Conference papers",
      tag: "ISMT 2026",
      title: "The Fundamental Diagram Localizes Conformal Prediction Failure in Freeway Speed Forecasting",
      authors: "P. S. Nishant and S. R. Patlolla",
      venue: "International Symposium on Multimodal Transportation (ISMT 2026), NUS, Singapore",
      booktitle: "International Symposium on Multimodal Transportation (ISMT)",
      year: 2026,
      status: "Accepted",
      image: "assets/img/ismt.jpg",
      alt: "Coverage against normalized occupancy for PeMS Districts 4 and 8, dropping sharply past the critical occupancy",
      tldr: "Split conformal prediction attains about 91% coverage on average but about 35% in congestion. The failure is localized by the fundamental diagram: coverage collapses as each sensor crosses its own critical occupancy.",
      abstract: "Short-term freeway speed forecasts matter most during congestion, but they are only actionable when paired with trustworthy uncertainty estimates. Conformal prediction offers a distribution-free coverage guarantee, yet that guarantee is marginal: it holds on average and can hide severe failures in specific traffic states. On two independent California freeway networks (Caltrans PeMS Districts 4 and 8), split conformal prediction attains roughly 91% coverage on average but collapses to about 35% during congestion, a failure masked by the free-flow majority. We show this failure is physically localized by the empirical fundamental diagram: coverage degrades as a sensor's occupancy approaches and crosses its own critical occupancy, and this degradation aligns across heterogeneous sensors once occupancy is normalized by each sensor's critical point. Within congestion the future-speed distribution is multimodal rather than merely wider, so the failure is distributional, not only a matter of scale. Conditioning conformal calibration on the fundamental-diagram regime restores congested-regime coverage at the cost of wider intervals there. The diagnostic uses only standard loop-detector data and adds no instrumentation.",
      links: {},
    },
    {
      group: "Conference papers",
      tag: "SEC 2026",
      title: "Bayesian Physics-Informed Neural Network for Elastic Modulus and Poisson's Ratio Estimation of Concrete via Embedded PZT Sensor",
      authors: "P. S. Nishant, K. H. Singh, M. Duddi, S. Mukherjee and B. Bhattacharyya",
      venue: "Structural Engineering Convention (SEC 2026), Springer",
      booktitle: "Structural Engineering Convention (SEC)",
      year: 2026,
      status: "Accepted",
      image: "assets/img/sec.jpg",
      alt: "Experimental setup: concrete cylinder with embedded PZT sensors, accelerometer and impact",
      tldr: "A two-stage Bayesian PINN estimates the elastic modulus and Poisson's ratio of cement paste from a single embedded sensor. Posterior means fall within 2% of ASTM C469, and 95% credible intervals contain the reference at every curing age.",
      abstract: "This paper presents a Bayesian Physics-Informed Neural Network (B-PINN) framework for non-destructive estimation of the elastic modulus E and Poisson's ratio of cement paste cylinders using an embedded piezoelectric (PZT) sensor. A steel ball impact generates P-waves whose voltage response is integrated with the 1D longitudinal wave equation through a two-stage pipeline. E and Poisson's ratio enter the physics jointly through the P-wave constrained modulus, so the wave speed constrains their combination rather than either constant in isolation. Stage 1 trains a deterministic PINN that solves the wave equation and learns the electromechanical coupling constant. Stage 2 employs stochastic variational inference to produce full posterior distributions. Validation against ASTM C469 at curing ages of 1, 14 and 28 days yields posterior means within 2% of the reference, with 95% credible intervals that contain the reference value at every age.",
      links: {},
    },
    {
      group: "Conference papers",
      tag: "InGARSS 2026",
      title: "Spatio-Temporal Reconstruction of MODIS Land Surface Temperature over Hyderabad Using Convolutional LSTM",
      authors: "P. S. Nishant, S. A. Nistala, U. V. Rohith and S. Upadhyaya",
      venue: "IEEE India Geoscience and Remote Sensing Symposium (InGARSS 2026)",
      booktitle: "IEEE India Geoscience and Remote Sensing Symposium (InGARSS)",
      year: 2026,
      status: "Accepted",
      image: "assets/img/ingarss.jpg",
      alt: "True land surface temperature, gappy input, ConvLSTM and ridge reconstructions, and their errors",
      tldr: "A lightweight ConvLSTM (about 195K parameters) reconstructs cloud-obscured MODIS land surface temperature, reducing RMSE by 35.7% relative to the best classical baseline on real 2017 gaps.",
      abstract: "Daily MODIS Land Surface Temperature records over the Hyderabad region are persistently degraded by cloud cover, sensor malfunctions and orbital downtime, with mean annual missingness exceeding 52% and daily rates reaching 100% during monsoon months. Classical gap-filling methods fail to jointly model spatio-temporal thermal dynamics under persistent multi-day streaks and full-scene gaps. We propose an enhanced ConvLSTM that integrates auxiliary geophysical features (NDVI, NDBI, DEM, day of year), residual connections, a masked MSE + SSIM loss and a curriculum gap-injection strategy. The lightweight model (about 195K parameters, CPU-trainable) achieves a 35.7% RMSE reduction over the best classical baseline on the held-out 2017 real-gap test set, while preserving spatial structure (SSIM 0.912) and temporal coherence (Pearson r above 0.94).",
      links: { poster: "assets/InGARSS2026_poster.pdf" },
    },
    {
      group: "Manuscripts in preparation",
      tag: "PAKDD 2027",
      title: "Reliability and Uncertainty of Vision-Language Models on Earth Observation Maps",
      authors: "S. R. Ramasamy Ramamurthy, P. S. Nishant, V. Dhruv and S. Upadhyaya",
      venue: "To be submitted to PAKDD 2027, Applied Data Science Track",
      image: "assets/img/vlm_tc.jpg",
      full: "assets/img/vlm_tc_full.jpg",
      alt: "ERA5 wind maps of Hurricane Ida with the storm core, storm zone and landfall coast regions marked",
      tldr: "Do open vision-language models (up to 32B parameters) read weather maps, or answer from titles, legends and text? On NASA GPM IMERG rainfall maps, confidence stays high as accuracy falls, and conformal coverage drops from a 90% target to 52 to 80% when answer options are reworded. On ERA5 tropical-cyclone sequences (96 storms, six basins), attention read-outs and causal region ablation show that models look at the storm but rarely use it.",
      links: {},
    },
  ],

  research: [
    {
      title: "Uncertainty Quantification for Traffic State Estimation",
      where: "Purdue University",
      with: "Dr. Eunhan Ka and Prof. Satish V. Ukkusuri",
      period: "Spring 2027",
      image: "assets/img/tse.jpg",
      alt: "Simulated ARZ density field over space and time",
      text: "Physics-informed corridor traffic state estimation with the LWR and ARZ models on I-24 MOTION data, with emphasis on calibrated uncertainty.",
    },
    {
      title: "Reward Design for Grounded Vision-Language Models",
      where: "IIT Hyderabad",
      with: "Prof. Shruti Upadhyaya",
      period: "Oct 2026 to present",
      image: "assets/img/vlm.jpg",
      alt: "The same NASA IMERG rainfall map shown clean and with a misleading 'Peak 12 mm (minor)' label",
      text: "The follow-up to our PAKDD study: if models answer from labels instead of the map, can training make them use the evidence? A reinforcement-learning pilot (GRPO with LoRA on Qwen2.5-VL) compares rewards for answer accuracy alone against rewards that also favour answers that depend on the evidence region, evaluated on held-out storms.",
    },
    {
      title: "Land-Use Mapping and Change Modelling for Transport Planning",
      where: "IIT Hyderabad",
      with: "Prof. Naveen Eluru",
      period: "Aug 2026 to present",
      image: "assets/img/landuse.jpg",
      alt: "Land-use map of the Hyderabad metropolitan region, 2023",
      text: "A 20 m land-use map of the Hyderabad Metropolitan Development Authority region from Sentinel-2, Open Buildings 2.5D and VIIRS (LightGBM, Google Earth Engine), reaching macro-F1 0.65 against 0.38 for the best of nine existing products. Land-use transitions from 2017 to 2023 are modelled with discrete choice models. Manuscript in preparation.",
    },
    {
      title: "Bayesian Physics-Informed Inversion for Concrete Properties",
      where: "IIT Hyderabad",
      with: "Prof. Biswarup Bhattacharyya",
      period: "Jan 2026 to present",
      image: "assets/img/bpinn.jpg",
      alt: "Posterior violins of E error and Poisson's ratio across curing ages",
      text: "A journal extension of the SEC 2026 paper: resonance-based two-stage Bayesian inversion with full posterior sampling and additional baselines. Manuscript in preparation.",
    },
    {
      title: "Driver Behaviour Classification at Highway Entry Ramps",
      where: "IIT Hyderabad",
      with: "Prof. Digvijay S. Pawar",
      period: "Jan to Jul 2026",
      text: "Latent driving styles of 155+ merging vehicles identified from ADAS trajectory data on the Hyderabad Outer Ring Road, with a CNN-BiLSTM classifier reaching 98.5% accuracy.",
    },
    {
      title: "Barriers to Adaptive Traffic Signal Adoption in India",
      where: "Ritsumeikan University and IIT Hyderabad",
      with: "Indo-Japanese Smart Mobility PBL Programme",
      period: "Aug to Dec 2026",
      text: "A joint India-Japan survey study on why adaptive signal control is rarely adopted in Indian cities, to be presented in Japan in December 2026.",
    },
  ],

  // Newest first. "date" is free text.
  news: [
    { date: "Spring 2027", text: "Joining Prof. Satish V. Ukkusuri's group at **Purdue University** as a remote research intern." },
    { date: "Dec 2026", text: "Presenting our India-Japan study on adaptive traffic signals at Ritsumeikan University, Japan, under the Sakura Science programme." },
    { date: "Dec 2026", text: "Presenting our Bayesian PINN paper at the **Structural Engineering Convention (SEC 2026)**." },
    { date: "Dec 2026", text: "Presenting our MODIS LST poster at **IEEE InGARSS 2026**, Hyderabad (1 to 4 December)." },
    { date: "2026", text: "Paper on conformal prediction and the fundamental diagram accepted at **ISMT 2026**, NUS Singapore." },
    { date: "2026", text: "Paper on Bayesian PINNs for concrete property estimation accepted at **SEC 2026** (Springer)." },
    { date: "2026", text: "Paper on MODIS land surface temperature reconstruction accepted at **IEEE InGARSS 2026**." },
    { date: "Aug 2026", text: "Selected as one of eight IIT Hyderabad students for the Indo-Japanese Smart Mobility PBL programme." },
    { date: "May 2026", text: "Began an AI engineering internship with KynosLogic, Nagoya (remote)." },
  ],

  experience: [
    { group: "Research" },
    { period: "Spring 2027", place: "West Lafayette, USA (remote)", role: "Research Intern", org: "Purdue University, Lyles School of Civil and Construction Engineering", with: "Advisors: Dr. Eunhan Ka, Prof. Satish V. Ukkusuri" },
    { period: "Jan 2026 to present", place: "Hyderabad, India", role: "Undergraduate Researcher", org: "Department of Civil Engineering, IIT Hyderabad", with: "Advisors: Prof. Shruti Upadhyaya, Prof. Naveen Eluru, Prof. Biswarup Bhattacharyya, Prof. Digvijay S. Pawar" },
    { period: "2026", place: "Hyderabad, India", role: "Research Collaboration", org: "National Remote Sensing Centre (NRSC), ISRO", with: "With S. R. Patlolla" },
    { period: "Aug to Dec 2026", place: "Japan and Hyderabad", role: "Project-Based Learning Programme", org: "Ritsumeikan University and IIT Hyderabad", with: "Sakura Science programme" },
    { group: "Industry" },
    { period: "May to Jul 2026", place: "Nagoya, Japan (remote)", role: "AI Engineering Intern", org: "KynosLogic Ltd.", with: "CAD road alignments to LandXML 1.2 with LLM-assisted parsing and coordinate clustering." },
    { period: "May to Jul 2025", place: "Doha, Qatar", role: "Transportation Engineering Intern", org: "CDM Smith Inc.", with: "Trip distribution, SIDRA junction capacity analysis for 2030 scenarios, bus stop design." },
    { period: "Dec 2024", place: "Doha, Qatar", role: "Roads and Infrastructure Intern", org: "HBK Contracting Company W.L.L.", with: "QA/QC on a $200M+ urban roads and utilities project." },
  ],

  honours: [
    { date: "2026", title: "Sakura Science Programme", text: "One of eight IIT Hyderabad students selected for the Indo-Japanese Smart Mobility PBL programme with Ritsumeikan University." },
    { date: "2023", title: "JEE Advanced", text: "All India Rank 8319 among 0.14M+ candidates." },
    { date: "2021 to 2023", title: "Merit Scholarship", text: "Full scholarship for academic excellence during intermediate education." },
  ],

  positions: [
    { date: "2026 to present", title: "General Secretary", org: "Civil Engineering Society, IIT Hyderabad" },
    { date: "2026 to present", title: "Editor-in-Chief", org: "Newsletter, IIT Hyderabad" },
    { date: "Jul 2025 to Aug 2026", title: "Transport Head", org: "Prayas, Rural Development Club, IIT Hyderabad" },
    { date: "2024 to 2026", title: "Ideation and Operations Head", org: "Alumni Cell, IIT Hyderabad" },
  ],

  contact: {
    text: "I am happy to discuss research, collaborations or graduate study.",
    address: "Department of Civil Engineering, Indian Institute of Technology Hyderabad, Kandi, Sangareddy, Telangana 502284, India",
  },

  updated: "November 2026",
};
