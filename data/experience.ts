export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  tech?: string[];
  /** Path under /public, e.g. /logos/csiro.png */
  logo?: string;
  /** True when the logo file is a full square with its own background. */
  logoBleed?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "CSIRO",
    role: "Computer Vision Research Intern",
    period: "Nov 2026 – Feb 2027",
    location: "Brisbane, QLD",
    logo: "/logos/csiro.png",
    description:
      "Vacation Studentship at CSIRO, Australia's national science agency, applying AI and computer vision to an applied research project.",
    highlights: [
      "Applying AI and computer vision methods to real research data as part of a CSIRO research team",
    ],
    tech: ["Computer Vision", "AI", "Python"],
  },
  {
    company: "University of Technology Sydney",
    role: "Research Office + DAIU Research Data Analytics Intern",
    period: "Oct 2026 – Nov 2026",
    location: "Sydney, NSW",
    logo: "/logos/uts.svg",
    description:
      "Intern with the UTS Research Office and the Data Analytics and Insights Unit (DAIU) on the Research KPI project for the DVCR office, working on automated reporting of research performance indicators.",
    highlights: [
      "Worked on automated data pipelines for UTS research KPIs in the Quality and Integrity stream (FWCI, CNCI, top-journal share, grant success, open access, retractions), drawing on SciVal, Scopus, Crossref and ARC/NHMRC data",
    ],
    tech: ["SciVal", "Scopus", "Crossref", "Data Pipelines", "Research Analytics"],
  },
  {
    company: "Nallawilli Bunjil",
    role: "Data Engineer",
    period: "Aug 2026 – Present",
    location: "Brookvale, NSW",
    logo: "/logos/bunjilview.png",
    logoBleed: true,
    description:
      "Geospatial data and ML engineering for environmental monitoring from drone surveys. I build the tools that turn raw drone orthomosaics and LiDAR into usable outputs: ML vegetation segmentation, per-tree profiling from LiDAR, a browser interface for running GPU classification jobs, and web publishing for large point clouds. I am also looking at how to automate the manual survey processing chain (photo editing, photogrammetry, LiDAR, PPK positioning and hyperspectral processing).",
    highlights: [
      "Vegetation mapping: built a semi-automatic labelling and segmentation pipeline for drone orthomosaics (PyTorch, DINOv2, SAM, DeepLabV3+, QGIS)",
      "LiDAR tree profiling: built a pipeline that segments individual trees from drone LiDAR and reports each tree's height, crown base, crown area and volume, and canopy density (GeoPackage, CSV and an HTML report), packaged as a Qt (PySide6) desktop app so non-technical staff can run it and inspect every tree in 3D",
      "Tree segmentation benchmark: compared classical crown segmentation methods (CHM watershed, Python ports of lidR's Dalponte 2016 and Li 2012) with the deep learning model SegmentAnyTree on labelled forest plots (FOR-instanceV2, CedarCypress3D), with an error analysis showing merged crowns as the main failure",
      "Analyst tooling: built a web GUI prototype (NiceGUI, SQLite job queue) so analysts can run the GPU vegetation classification workflow without the terminal",
      "LiDAR publishing: tested py3dtiles for serving drone LiDAR in CesiumJS, converting an 18.8 million point survey in 31 s and verifying with laspy that every point attribute survived the conversion",
      "Pipeline automation: mapping the current manual workflow (Lightroom, Agisoft Metashape, DJI Terra, AUSPOS, GRYFN) to find the steps that can be scripted end to end",
    ],
    tech: ["Python", "PyTorch", "LiDAR", "QGIS", "rasterio", "GeoPandas", "PySide6", "NiceGUI", "py3dtiles", "CesiumJS"],
  },
  {
    company: "University of Technology Sydney",
    role: "Research Assistant",
    period: "Nov 2025 – Sep 2026",
    location: "Sydney, NSW",
    logo: "/logos/uts.svg",
    description:
      "Cross-area research role spanning data analysis, data preprocessing, and backend server modules for research projects. Currently exploring Vision-Language Models (VLM) and Generative Adversarial Networks (GAN).",
    highlights: [
      "Data analysis: cleaned and analysed noisy multi-source OCR datasets, ran iterative model experiments, translated findings into reproducible workflows",
      "Data preprocessing: built normalisation, cleaning, and feature-extraction pipelines for downstream modelling across multi-source datasets",
      "Backend server modules: contributed TCP, OBS WebSocket, and REST API layers for a game-research project enabling real-time messaging and programmatic control",
      "Researched Vision-Language Models and GANs: multimodal understanding and generative modelling experiments",
    ],
    tech: ["Python", "PyTorch", "Pandas", "NumPy", "FastAPI", "VLM", "GAN"],
  },
];
