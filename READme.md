# 🌍 Global Pathways AI — ML-Powered Career Decision System

Global Pathways AI is an **end-to-end AI decision support system** that helps users decide whether to **study or work locally or abroad**, based on their profile, financial capacity, and risk tolerance.

Unlike prompt-based AI tools, this project uses a **trained Machine Learning classifier**, deployed as a production-ready API that provides clear, deterministic recommendations.

## ✨ Key Features

- **4-class ML prediction** with clear decision outcomes:
  - Stay Local & Work
  - Stay Local & Study
  - Go Abroad & Work
  - Go Abroad & Study
- **Trained on structured datasets** for reliable, data-driven decisions
- **FastAPI ML backend** deployed on Render
- **Secure inference** via Supabase Edge Functions (Deno)
- **Modern React frontend** with TypeScript and clean UX
- **No hardcoded rules** — all decisions are model-driven
- **Comprehensive pathway analysis** with pros/cons, timelines, and costs
- **Alternative pathway suggestions** for flexible planning

## 🏗️ Architecture

```
React Frontend (Vite + TypeScript)
        ↓
Supabase Edge Function (Deno)
        ↓
FastAPI ML Service (Render)
        ↓
Trained ML Model (.pkl)
```

## 🧪 Machine Learning Details

- **Model Type:** Multiclass Classification (4 classes)
- **Algorithm:** Logistic Regression (balanced, multinomial)
- **Preprocessing Pipeline:**
  - One-Hot Encoding for categorical features
  - Standard Scaling for numerical features
  - Missing value imputation
- **Key Features:**
  - Education level (Bachelor's, Master's, etc.)
  - Budget & time horizon
  - Loan eligibility
  - Family support preferences
  - Career switch intent
  - Work visa & skill shortage signals

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation
- **Lucide React** for icons

### Backend & ML
- **FastAPI** (Python) for ML API
- **scikit-learn** for ML model
- **pandas & numpy** for data processing
- **Supabase Edge Functions** (Deno) for serverless API
- **Render** for ML service deployment

### Development & Deployment
- **Bun** package manager
- **ESLint** for code linting
- **PostCSS** for CSS processing
- **GitHub** for version control

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Supabase CLI (for local development)
- Python 3.8+ (for ML service development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd globaledu
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Fill in your Supabase credentials and other environment variables
   ```

4. **Start development server**
   ```bash
   bun run dev
   ```

5. **Build for production**
   ```bash
   bun run build
   ```

## 📁 Project Structure

```
globaledu/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # shadcn/ui components
│   │   └── ...            # Custom components
│   ├── contexts/          # React contexts
│   ├── hooks/             # Custom React hooks
│   ├── integrations/      # External service integrations
│   │   └── supabase/      # Supabase client & types
│   ├── lib/               # Utility functions
│   ├── pages/             # Page components
│   └── types/             # TypeScript type definitions
├── supabase/
│   ├── config.toml        # Supabase configuration
│   ├── functions/         # Edge functions
│   │   └── pathway-decision/  # ML decision API
│   └── migrations/        # Database migrations
├── .vscode/               # VS Code settings
└── package.json           # Dependencies and scripts
```

## 🔧 Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run lint` - Run ESLint

## 🌐 API Endpoints

### Supabase Edge Function
- **POST** `/functions/v1/pathway-decision`
  - Accepts user profile data
  - Returns ML-powered pathway recommendation

### ML Service (Render)
- **POST** `/predict`
  - Accepts processed user features
  - Returns prediction (0-3) with confidence

## 📊 User Flow

1. **Onboarding:** User completes detailed profile form
2. **Analysis:** Frontend sends data to Supabase Edge Function
3. **ML Prediction:** Edge function calls Render ML API
4. **Results:** Structured recommendation with pros/cons displayed
5. **Alternatives:** Additional pathway options provided

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Why This Project Matters

- **No prompt engineering** required
- **No LLM hallucination** issues
- **Deterministic, explainable** ML decisions
- **Production-ready** deployment architecture
- **Real-world impact** for career decision-making

---

Built with ❤️ for smarter career decisions
