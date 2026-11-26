/*
  ALL SITE CONTENT LIVES HERE.
  To add a paper, news item or project: copy an existing entry, edit it, save, push.

  Inline formatting in any text field:  **bold**   *italic*   [text](url)
  Images go in assets/img/ (about 720 px wide is plenty).

  Rule for this site: every number here must match the CV, the SOP and the project's own README.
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
    { label: "ORCID", url: "https://orcid.org/0009-0005-7571-7676" },
    // { label: "Google Scholar", url: "https://scholar.google.com/citations?user=XXXX" },
    { label: "GitHub", url: "https://github.com/SaiNishant0203" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sainishantpratapani" },
    { label: "Curriculum Vitae (PDF)", url: "assets/Sai_Nishant_Pratapani_CV.pdf", strong: true },
  ],

  about: [
    "I am a final-year undergraduate in Civil Engineering at the Indian Institute of Technology Hyderabad. My research asks a simple question of transportation models: *when can they be trusted?* I work on uncertainty quantification at the intersection of traffic flow theory and machine learning, including conformal prediction under regime shift, physics-informed models for traffic state estimation, and the reliability of vision-language models on geospatial data.",
    "At IIT Hyderabad I work with Prof. Shruti Upadhyaya, Prof. Naveen Eluru and Prof. Biswarup Bhattacharyya, and with S. R. Patlolla (NRSC, ISRO). In Spring 2027 I will join Prof. Satish V. Ukkusuri's group at **Purdue University** as a remote research intern, working with Dr. Eunhan Ka on physics-informed learning and uncertainty quantification for traffic state estimation.",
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
    abstract: optional. Only add one that matches the final (camera-ready) paper.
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
      alt: "Coverage of conformal prediction intervals against normalized occupancy on two PeMS districts",
      tldr: "We explored conformal prediction for short-term freeway speed forecasting on Caltrans PeMS data. Coverage that holds on average drops sharply in congested traffic, and the empirical fundamental diagram shows where these failures occur.",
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
      tldr: "A Bayesian physics-informed neural network, constrained by the wave equation, that estimates the elastic modulus and Poisson's ratio of concrete from embedded PZT sensor data. Uncertainty comes from stochastic variational inference.",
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
      tldr: "Clouds hide about half of the daily MODIS land surface temperature pixels over Hyderabad. A small ConvLSTM (71,729 parameters) fills the gaps from the previous 10 days of temperature plus NDVI, NDBI, elevation and day of year. On clear 2017 days hidden with real cloud masks, it reaches 1.60 °C RMSE against 2.07 °C for ridge regression.",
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
      tldr: "Do open vision-language models (up to 32B parameters) read weather maps, or answer from titles, legends and text? On NASA GPM IMERG rainfall maps, confidence stays high as accuracy falls, and conformal coverage drops from a 90% target to 52 to 80% when answer options are reworded. On ERA5 tropical-cyclone map sequences, attention read-outs and causal region ablation show that models look at the storm but rarely use it.",
      links: {},
    },
  ],

  research: [
    {
      title: "Uncertainty Quantification for Traffic State Estimation",
      where: "Purdue University",
      with: "Dr. Eunhan Ka and Prof. Satish V. Ukkusuri",
      period: "From Spring 2027",
      text: "Physics-informed learning and uncertainty quantification for traffic state estimation.",
    },
    {
      title: "Land-Use Mapping and Change Modelling for Transport Planning",
      where: "IIT Hyderabad",
      with: "Prof. Naveen Eluru",
      period: "Aug 2026 to present",
      image: "assets/img/landuse.jpg",
      alt: "Land-use map of the Hyderabad metropolitan region, 2023",
      text: "A 20 m land-use map of the Hyderabad Metropolitan Development Authority region from Sentinel-2, Open Buildings 2.5D and VIIRS night lights (LightGBM, Google Earth Engine). On hand-labelled test points it reaches macro-F1 0.65 (95% CI 0.58 to 0.72), against 0.52 for the best existing product. Building on these maps, land-use change from 2017 to 2023 is modelled as a discrete choice: whether open land is built on within three years. Manuscript in preparation.",
    },
    {
      title: "Bayesian Physics-Informed Inversion for Concrete Properties",
      where: "IIT Hyderabad",
      with: "Prof. Biswarup Bhattacharyya",
      period: "Jan 2026 to present",
      image: "assets/img/bpinn.jpg",
      alt: "Posterior distributions of elastic modulus error and Poisson's ratio across curing ages",
      text: "Extending the SEC 2026 paper into a journal article with new methods and more baselines. Manuscript in preparation.",
    },
    {
      title: "Driver Behaviour Classification at Highway Entry Ramps",
      where: "IIT Hyderabad",
      with: "Prof. Digvijay S. Pawar",
      period: "Jan to Jul 2026",
      text: "Clustered speed and acceleration features of 155+ merging vehicles from ADAS trajectory data on the Hyderabad Outer Ring Road into latent driving-behaviour classes.",
    },
    {
      title: "Barriers to Adopting Adaptive Traffic Signals in India",
      where: "IIT Hyderabad and Ritsumeikan University, Japan",
      with: "Sakura Science Programme",
      period: "Aug 2026 to present",
      text: "As part of a joint India-Japan team in a project-based learning programme, working on the barriers to adopting adaptive traffic signals in Indian cities, where signal timings rarely respond to real traffic.",
    },
    {
      title: "Steering Vision-Language Models toward Grounded Answers",
      where: "IIT Hyderabad",
      with: "Prof. Shruti Upadhyaya",
      period: "Planned",
      text: "A planned next step after the PAKDD study: exploring reinforcement learning to steer vision-language models toward answers grounded in the map evidence.",
    },
  ],

  // Newest first. "date" is free text.
  news: [
    { date: "Spring 2027", text: "Joining Prof. Satish V. Ukkusuri's group at **Purdue University** as a remote research intern." },
    { date: "Dec 2026", text: "Presenting our Bayesian PINN paper at the **Structural Engineering Convention (SEC 2026)**." },
    { date: "Dec 2026", text: "Presenting our MODIS LST poster at **IEEE InGARSS 2026**, Hyderabad (1 to 4 December)." },
    { date: "2026", text: "Paper on conformal prediction and the fundamental diagram accepted at **ISMT 2026**, NUS Singapore." },
    { date: "2026", text: "Paper on Bayesian PINNs for concrete property estimation accepted at **SEC 2026** (Springer)." },
    { date: "2026", text: "Paper on MODIS land surface temperature reconstruction accepted at **IEEE InGARSS 2026**." },
    { date: "Aug 2026", text: "Selected as one of eight IIT Hyderabad students for a project-based learning programme with Ritsumeikan University, Japan, under the Sakura Science Programme." },
    { date: "May 2026", text: "Began an AI engineering internship with KynosLogic, Nagoya (remote)." },
  ],

  experience: [
    { group: "Research" },
    { period: "Spring 2027", place: "West Lafayette, USA (remote)", role: "Research Intern", org: "Purdue University, Lyles School of Civil and Construction Engineering", with: "Advisors: Dr. Eunhan Ka, Prof. Satish V. Ukkusuri" },
    { period: "Jan 2026 to present", place: "Hyderabad, India", role: "Undergraduate Researcher", org: "Department of Civil Engineering, IIT Hyderabad", with: "Advisors: Prof. Shruti Upadhyaya, Prof. Naveen Eluru, Prof. Biswarup Bhattacharyya, Prof. Digvijay S. Pawar" },
    { period: "2026", place: "Hyderabad, India", role: "Research Collaboration", org: "National Remote Sensing Centre (NRSC), ISRO", with: "With S. R. Patlolla" },
    { period: "Aug 2026 to present", place: "Hyderabad, India", role: "Project-Based Learning Programme", org: "Ritsumeikan University, Japan, and IIT Hyderabad", with: "Sakura Science Programme" },
    { group: "Industry" },
    { period: "May to Jul 2026", place: "Nagoya, Japan (remote)", role: "AI Engineering Intern", org: "KynosLogic Ltd.", with: "CAD road alignments to LandXML 1.2 with LLM-assisted parsing and coordinate clustering." },
    { period: "May to Jul 2025", place: "Doha, Qatar", role: "Transportation Engineering Intern", org: "CDM Smith Inc.", with: "Trip distribution, SIDRA junction capacity analysis for 2030 scenarios, bus stop design." },
    { period: "Dec 2024", place: "Doha, Qatar", role: "Roads and Infrastructure Intern", org: "HBK Contracting Company W.L.L.", with: "QA/QC on a $200M+ urban roads and utilities project." },
  ],

  honours: [
    { date: "2026", title: "Sakura Science Programme", text: "One of eight IIT Hyderabad students selected for a project-based learning programme with Ritsumeikan University, Japan." },
    { date: "2023", title: "JEE Advanced", text: "All India Rank 8319 among 0.14M+ candidates." },
    { date: "2021 to 2023", title: "Merit Scholarship", text: "Full scholarship for academic excellence during intermediate education." },
  ],

  positions: [
    { date: "2026 to present", title: "General Secretary", org: "Civil Engineering Society, IIT Hyderabad" },
    { date: "2026 to present", title: "Editor-in-Chief", org: "Newsletter, IIT Hyderabad" },
    { date: "Jul 2025 to Aug 2026", title: "Head", org: "Prayas, Rural Development Club, IIT Hyderabad" },
    { date: "2024 to 2026", title: "Ideation and Operations Head", org: "Alumni Cell, IIT Hyderabad" },
  ],

  contact: {
    text: "I am happy to discuss research and collaborations.",
    address: "Department of Civil Engineering, Indian Institute of Technology Hyderabad, Kandi, Sangareddy, Telangana 502284, India",
  },

  updated: "November 2026",
};
