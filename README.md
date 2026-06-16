# 🌱 CarbonCalc: Carbon Footprint Calculator & Sustainability Assistant

<p>
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white" alt="Flask">
  <img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="TailwindCSS">
  <img src="https://img.shields.io/badge/Google_Gemini-4285F4?style=flat-square&logo=google&logoColor=white" alt="Gemini">
</p>

CarbonCalc is a web-based sustainability platform designed to help users understand, calculate, and reduce their carbon footprint through interactive calculators, environmental insights, and an AI-powered sustainability assistant.

The platform allows users to estimate emissions generated from household electricity consumption, personal vehicles, air travel, and public transportation. It also provides educational resources and personalized sustainability recommendations that encourage environmentally conscious decision-making.

By combining modern web technologies with conversational AI, CarbonCalc transforms complex environmental data into simple, actionable insights that help users adopt greener and more sustainable lifestyles.

---

# 🎯 Problem Statement

Climate change is one of the most pressing global challenges today. However, many individuals are unaware of how their daily activities contribute to carbon emissions and environmental impact.

CarbonCalc addresses this challenge by providing an intuitive platform where users can calculate their carbon footprint, learn about sustainability, and receive personalized recommendations to reduce their environmental impact.

---

# 🌟 Key Features

## 🌍 Carbon Footprint Calculators

* Household Electricity Emissions Calculator
* Vehicle Carbon Emissions Calculator
* Flight Emissions Calculator
* Public Transportation Emissions Calculator

## 🤖 EcoMind AI Sustainability Assistant

* Gemini-powered conversational assistant
* Answers sustainability-related questions
* Explains carbon footprint concepts
* Provides environmental awareness guidance
* Suggests practical methods for reducing emissions

## 📊 Interactive Sustainability Dashboard

* Total Carbon Footprint Overview
* Emission Source Breakdown
* Carbon Impact Analysis
* Sustainability Insights
* Visual Analytics using Recharts

## 🌱 Personalized Recommendations

* Energy-saving suggestions
* Sustainable transportation alternatives
* Lifestyle improvement recommendations
* Carbon reduction strategies

## 📚 Educational Sustainability Hub

* Understanding Carbon Footprints
* Environmental Impact Awareness
* Sustainable Living Tips
* Climate Change Education

---

# 🏗️ Technical Architecture

## 1. Carbon Calculation Engine

The Carbon Calculation Engine serves as the foundation of the platform.

It processes user inputs from multiple emission categories:

* Household Electricity Consumption
* Personal Vehicle Usage
* Flight Travel
* Public Transportation Usage

Using standardized emission factors, the engine calculates estimated carbon emissions and presents the results in an easy-to-understand format.

---

## 2. Analytics & Visualization Layer

The analytics layer transforms carbon footprint calculations into meaningful visual insights.

### Dashboard Outputs

* Total Carbon Footprint
* Emission Source Distribution
* Sustainability Insights
* Environmental Impact Analysis

Interactive charts and visualizations are built using Recharts to improve user understanding and engagement.

---

## 3. AI Sustainability Assistant

The EcoMind Assistant is powered by Google Gemini.

Users can ask questions such as:

```text
How can I reduce my household carbon footprint?

What is carbon offsetting?

How much CO₂ does a flight generate?

Suggest eco-friendly alternatives for commuting.
```

The assistant provides educational guidance, sustainability recommendations, and environmental insights through natural language interactions.

---

# 📈 Dashboard Metrics

## Carbon Overview Dashboard

* Total Carbon Footprint
* Emission Breakdown by Category
* Carbon Impact Summary
* Sustainability Insights

## Emission Analytics

* Electricity Usage Impact
* Transportation Emission Analysis
* Flight Emission Contribution
* Public Transport Impact Assessment

## Sustainability Reports

* Carbon Reduction Opportunities
* Environmental Impact Summary
* Personalized Recommendations

---

# 🛠️ Tech Stack

## Frontend

* React
* Vite
* React Router
* Tailwind CSS
* Vanilla CSS
* Google Fonts (Bitter, Manrope, Fira Sans)
* Material Symbols
* Recharts

## Backend

* Python
* Flask
* Flask-CORS

## Database

* SQLite3

## Artificial Intelligence

* Google Gemini API
* Google GenAI SDK (google-genai)

---

# 📂 Project Structure

```text
CarbonCalc/

├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Home, Calculator, Chatbot, About, Tips
│   │   ├── services/         # API integration
│   │   ├── assets/           # Images, icons, fonts
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app.py                # Flask server
│   ├── calculator.py         # Carbon calculation logic
│   ├── chatbot.py            # Gemini AI integration
│   ├── database.db
│   ├── requirements.txt
│   └── .env
│
├── README.md
└── .gitignore
```

---

# 🚀 Getting Started

## 1. Prerequisites

Ensure you have the following installed:

* Python 3.10+
* Node.js 18+
* Git

---

## 2. Clone Repository

```bash
git clone https://github.com/yourusername/CarbonCalc.git

cd CarbonCalc
```

---

## 3. Install Frontend Dependencies

```bash
cd frontend

npm install
```

---

## 4. Install Backend Dependencies

```bash
cd backend

pip install -r requirements.txt
```

---

## 5. Configure Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key
```

---

## 6. Run Backend Server

```bash
python app.py
```

Backend will run on:

```text
http://localhost:5000
```

---

## 7. Run Frontend

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

# 🤝 Contributing

Contributions, suggestions, and feature requests are welcome.

Feel free to fork the repository, open issues, and submit pull requests to improve CarbonCalc.

---

© 2026 Kunal Singh
