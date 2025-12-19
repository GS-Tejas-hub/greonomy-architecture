# Greonomy - Digital Sustainability Twin Architecture

![Greonomy Logo](https://img.shields.io/badge/🌿-GREONOMY-10B981?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Design%20Phase-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🌍 Overview

**Greonomy** is an AI-powered **Digital Sustainability Twin** platform designed for sustainable manufacturing in the automotive and green industries. This repository contains the complete architecture visualization and design documentation.

## ✨ Features

- **Material Registry** - Governed master data system with 50K+ materials
- **AI Intake Layer** - CAD parsing, NLP matching, semantic embeddings
- **LCA Engine** - Life Cycle Assessment with eILCD/Ecoinvent integration
- **Green Score** - Unified sustainability metric (0-100)
- **What-If Simulation** - Test changes before committing
- **Compliance Mapper** - ISO 14040, REACH, RoHS, EU Battery Regulation

## 🏗️ Architecture Sections

| Section | Description |
|---------|-------------|
| 01 | User Entry Points (CAD, Material Code, NLP) |
| 02 | AI Intake Layer (Universal Parser) |
| 03 | Material Registry (Core Database) |
| 04 | Sustainability Intelligence Hub |
| 05 | What-If Simulation Engine |
| 06 | Output & Insights Layer |
| 07 | Governance & Admin Layer |
| 08 | Technology Stack |
| 09 | API Reference |
| 10 | Complete System Flowchart |
| 11 | User Journey |
| 12 | Sample Material Detail View |
| 13 | Implementation Roadmap |

## 🛠️ Tech Stack

### Frontend
- Next.js 14 + React + TypeScript
- Tailwind CSS + Framer Motion

### Backend
- FastAPI (Python 3.11+)
- PostgreSQL + pgvector
- Celery + Redis

### AI/ML
- Sentence-BERT (embeddings)
- OpenAI/Claude API
- FreeCAD/pythonOCC (CAD parsing)

## 📁 File Structure

```
greonomy-architecture/
├── index.html            # Main visualization page
├── styles.css            # Base styles & variables
├── components.css        # Sections 1-6 styles
├── components2.css       # Sections 7-9 styles
├── sections.css          # Flowchart & journey styles
├── sections2.css         # Material detail styles
├── sections3.css         # Implementation styles
├── animations.css        # Keyframes & effects
├── script.js             # Main interactivity
├── sections-loader.js    # Dynamic section loader
└── sections/
    ├── flowchart.html
    ├── user-journey.html
    ├── material-detail.html
    └── implementation.html
```

## 🚀 Quick Start

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/greonomy-architecture.git
```

2. Open `index.html` in your browser, or serve locally:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```

3. Visit `http://localhost:8000`

## 📊 Implementation Phases

| Phase | Duration | Focus |
|-------|----------|-------|
| Phase 1 | Weeks 1-4 | Foundation & Core Registry |
| Phase 2 | Weeks 5-8 | AI Intake & NLP Layer |
| Phase 3 | Weeks 9-12 | LCA & Intelligence Hub |
| Phase 4 | Weeks 13-16 | Frontend & User Experience |

## 📈 Success Metrics

- API Response Time: <100ms
- Material Match Accuracy: 95%+
- System Uptime: 99.9%
- CAD Parse Time: <5s

## 🤝 Contributing

This is a design/architecture visualization. For implementation discussions, please open an issue.

## 📄 License

MIT License - feel free to use this architecture as inspiration for your sustainability projects.

---

**Made with 💚 for a sustainable future**

🌿 *Greonomy - Building Greener Products, Intelligently*
