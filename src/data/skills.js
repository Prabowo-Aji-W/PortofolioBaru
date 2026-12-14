/**
 * SKILLS
 * ------------------------------------------------------------------
 * Each category has a title, an icon and a list of items.
 * An item is either a string, or { name, level } to show a small badge.
 * No percentage bars are used on purpose: skill levels are only shown
 * when you write them yourself.
 *
 * Available icons: code | chart | brain | trend | pipeline | database
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'code',
    items: ['Python', 'SQL', 'C'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: 'chart',
    items: ['Pandas', 'NumPy', 'Data Cleaning', 'Exploratory Data Analysis', 'Data Visualization'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: 'brain',
    items: ['Scikit-learn', 'K-Means', 'Random Forest', 'XGBoost', 'LSTM'],
  },
  {
    id: 'time-series',
    title: 'Time Series Analysis',
    icon: 'trend',
    items: ['ARIMA', 'SARIMA', 'Forecasting'],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    icon: 'pipeline',
    items: ['Prefect', 'dbt', 'DuckDB', 'ETL Pipeline'],
  },
  {
    id: 'database-tools',
    title: 'Database & Tools',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'Git', 'GitHub', 'VS Code', { name: 'Power BI', level: 'Basic' }],
  },
];
