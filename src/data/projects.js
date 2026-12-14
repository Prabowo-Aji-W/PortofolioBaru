/**
 * PROJECTS
 * ------------------------------------------------------------------
 * Add, remove, or edit projects here. The order here is the order on the page.
 *
 * Fields:
 *   id          unique, lowercase-with-dashes
 *   title       project name
 *   description short description (1–3 sentences)
 *   categories  one or more of the PROJECT_CATEGORIES below (used by the filter)
 *   tech        list of technologies
 *   image       preview image path inside /public, e.g. 'images/projects/my-project.jpg'
 *               null -> a clean placeholder is shown (never a fake screenshot)
 *   github      repository URL, or null if not published yet
 *   demo        live demo URL, or null if there is no demo
 *   featured    true to give the card a highlighted border
 */
export const PROJECT_CATEGORIES = [
  'All',
  'Data Analytics',
  'Machine Learning',
  'Data Engineering',
  'Research',
];

export const projects = [
  {
    id: 'bitcoin-altcoin-correlation',
    title: 'Bitcoin and Altcoin Correlation Dynamics Analysis',
    description:
      'Analyzing the dynamic relationship between Bitcoin and selected altcoins using Rolling Correlation and PELT change point detection to identify structural changes in cryptocurrency market correlations.',
    categories: ['Research', 'Data Analytics'],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Ruptures', 'Statistical Analysis'],
    image: null,
    github: null,
    demo: null,
    featured: true,
  },
  {
    id: 'crypto-etl-lstm',
    title: 'Cryptocurrency ETL Pipeline and LSTM Prediction',
    description:
      'Developing an automated cryptocurrency data pipeline using Binance data, including data ingestion, validation, cleaning, data quality testing, and LSTM prediction evaluation.',
    categories: ['Data Engineering', 'Machine Learning'],
    tech: ['Python', 'Prefect', 'dbt', 'DuckDB', 'Binance API', 'LSTM'],
    image: null,
    github: null,
    demo: null,
    featured: false,
  },
  {
    id: 'kencana-travel-analytics',
    title: 'Kencana Travel Business Analytics',
    description:
      'Analyzing transportation transaction data using RFM customer segmentation, K-Means clustering, demand forecasting, and route performance analysis.',
    categories: ['Data Analytics', 'Machine Learning'],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'ARIMA', 'SARIMA', 'PostgreSQL', 'React'],
    image: null,
    github: null,
    demo: null,
    featured: false,
  },
  {
    id: 'bitcoin-volatility-dashboard',
    title: 'Bitcoin Volatility Analysis Dashboard',
    description:
      'Building a cryptocurrency volatility analysis dashboard using machine learning models to analyze and visualize Bitcoin market volatility.',
    categories: ['Machine Learning', 'Data Analytics'],
    tech: ['Python', 'Pandas', 'Random Forest', 'XGBoost', 'Streamlit'],
    image: null,
    github: null,
    demo: null,
    featured: false,
  },
  {
    id: 'exploratory-data-analysis',
    title: 'Exploratory Data Analysis',
    description:
      'Performing data cleaning, transformation, statistical exploration, and data visualization to discover meaningful insights from datasets.',
    categories: ['Data Analytics'],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL'],
    image: null,
    github: null,
    demo: null,
    featured: false,
  },
];
