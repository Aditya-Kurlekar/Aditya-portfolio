import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "moodline-emotion-prediction",
    title: "Moodline — Deep Learning-Based Emotion Prediction",
    description:
      "Web application that predicts emotions in text using a trained BiGRU model with FastAPI backend, deployed on Render.",
    longDescription:
      "Built a web application that predicts emotions in text using a trained BiGRU model. Integrated the model and tokenizer with a FastAPI backend. Implemented six emotion categories: Joy, Love, Anger, Fear, Sadness, and Surprise. Deployed the application on Render.",
    problemStatement:
      "Classify text input into one of six emotion categories (Joy, Love, Anger, Fear, Sadness, Surprise) using deep learning.",
    dataset: undefined,
    keyInsights: undefined,
    results: undefined,
    technologies: [
      "Python",
      "TensorFlow/Keras",
      "BiGRU",
      "FastAPI",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    category: "machine-learning",
    githubUrl: "https://github.com/Aditya-Kurlekar/Emotion-Prediction",
    liveUrl: "https://emotion-prediction-fr2v.onrender.com",
    image: "/projects/moodline-cover.svg",
    featured: true,
    createdAt: "",
    updatedAt: "",
  },
  {
    id: "mental-health-score-predictor",
    title: "Mental Health Score Predictor — Machine Learning",
    description:
      "Machine-learning application to estimate mental health scores from input features, with data preprocessing, model training, and deployed prediction interface.",
    longDescription:
      "Developed a machine-learning application to estimate scores from relevant input features. Performed data preprocessing and exploratory data analysis. Trained and evaluated models using suitable metrics. Created and deployed a user-facing prediction interface.",
    problemStatement:
      "Predict mental health scores based on relevant input features using machine learning.",
    dataset: undefined,
    keyInsights: undefined,
    results: undefined,
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "FastAPI",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    category: "machine-learning",
    githubUrl: "https://github.com/Aditya-Kurlekar/Mental-health-score-predictor",
    liveUrl: "https://mental-health-score-predictor-1-p57m.onrender.com",
    image: "/projects/mental-health-cover.svg",
    featured: true,
    createdAt: "",
    updatedAt: "",
  },
  {
    id: "blinkit-sales-analysis",
    title: "Blinkit Sales Analysis — Power BI",
    description:
      "Interactive Power BI dashboard analyzing sales trends, customer behavior, and regional performance with DAX measures and KPIs.",
    longDescription:
      "Designed an interactive dashboard to analyze sales trends, customer behavior, and regional performance. Cleaned and transformed data using Power Query. Created relationships across multiple datasets. Developed DAX measures and KPIs for revenue, profit margin, sales growth, and customer retention.",
    problemStatement:
      "Provide stakeholders with an interactive, self-service dashboard to monitor sales performance across multiple dimensions.",
    dataset: undefined,
    keyInsights: undefined,
    results: undefined,
    technologies: ["Power BI", "Power Query", "DAX"],
    category: "visualization",
    githubUrl: "https://github.com/Aditya-Kurlekar/Blinkit-sales-analysis-PowerBI",
    liveUrl: undefined,
    image: "/projects/blinkit-cover.svg",
    featured: false,
    createdAt: "",
    updatedAt: "",
  },
];