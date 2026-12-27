export type SkillIconKey =
  | 'python'
  | 'sql'
  | 'mysql'
  | 'excel'
  | 'powerbi'
  | 'pandas'
  | 'numpy'
  | 'matplotlib'
  | 'seaborn'
  | 'statistics'
  | 'eda'
  | 'cleaning'
  | 'regression'
  | 'sklearn'
  | 'scipy';

export type SkillSource = 'resume' | 'project';

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  source: SkillSource;
  summary: string;
  roleInAnalysis: string;
  highlights: string[];
  relatedProjectSlugs: string[];
  iconKey: SkillIconKey;
  span?: 'wide' | 'standard';
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillItems: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    source: 'resume',
    summary:
      'Primary programming language for structured data workflows, exploratory analysis, and statistical modeling.',
    roleInAnalysis:
      'Connects data ingestion, cleaning, transformation, statistical testing, visualization, and predictive modeling in one reproducible workflow.',
    highlights: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy', 'Scikit-learn'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'python',
    span: 'wide',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming',
    source: 'resume',
    summary:
      'Declarative query language for filtering, joining, aggregating, and extracting structured datasets.',
    roleInAnalysis:
      'Enables reproducible data extraction and aggregation directly from relational databases before analysis and visualization.',
    highlights: ['SELECT & JOINs', 'GROUP BY', 'Filtering', 'Aggregations'],
    relatedProjectSlugs: [],
    iconKey: 'sql',
    span: 'standard',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    source: 'resume',
    summary:
      'Relational database management and SQL querying for structured data retrieval.',
    roleInAnalysis:
      'Supports filtering, grouping, relational joins, aggregation, and dependable extraction of clean analysis-ready tables.',
    highlights: ['SQL querying', 'Relational joins', 'Aggregations', 'Data retrieval'],
    relatedProjectSlugs: [],
    iconKey: 'mysql',
    span: 'standard',
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'Data Analysis',
    source: 'resume',
    summary:
      'Tabular data manipulation, cleaning, reshaping, and cohort grouping in Python.',
    roleInAnalysis:
      'Used to inspect missing values, filter outliers, aggregate transaction series, and reshape customer retention cohorts.',
    highlights: ['Data cleaning', 'GroupBy aggregations', 'Time-series indexing', 'Cohort matrices'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'pandas',
    span: 'standard',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'Data Analysis',
    source: 'resume',
    summary:
      'Fast numerical computing, vectorized array operations, and statistical calculations.',
    roleInAnalysis:
      'Provides the mathematical foundation for mean, standard deviation, Z-Score calculations, and model input arrays.',
    highlights: ['Vectorized arrays', 'Summary statistics', 'Z-Score math', 'Numerical pipelines'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'numpy',
    span: 'standard',
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Data Visualization',
    source: 'resume',
    summary:
      'Interactive business intelligence dashboards and visual reporting.',
    roleInAnalysis:
      'Transforms processed analytical tables into interactive views that communicate trends clearly to non-technical stakeholders.',
    highlights: ['Dashboard design', 'Visual storytelling', 'Interactive slicing', 'KPI reporting'],
    relatedProjectSlugs: [],
    iconKey: 'powerbi',
    span: 'wide',
  },
  {
    id: 'advanced-excel',
    name: 'Advanced Excel',
    category: 'Data Visualization',
    source: 'resume',
    summary:
      'Structured spreadsheet analysis, dynamic formulas, pivot tables, and reporting.',
    roleInAnalysis:
      'Enables rapid tabular validation, summary reporting, and accessible chart presentation for business teams.',
    highlights: ['Pivot tables', 'Structured formulas', 'Data cleaning', 'Summary charts'],
    relatedProjectSlugs: [],
    iconKey: 'excel',
    span: 'standard',
  },
  {
    id: 'matplotlib',
    name: 'Matplotlib',
    category: 'Data Visualization',
    source: 'resume',
    summary:
      'Customizable Python plotting library for distributions, trends, and regression lines.',
    roleInAnalysis:
      'Used across projects to plot transaction distributions, historical price trajectories, and forecast overlays.',
    highlights: ['Line & trend charts', 'Histograms', 'Forecast overlays', 'Figure annotations'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'matplotlib',
    span: 'standard',
  },
  {
    id: 'seaborn',
    name: 'Seaborn',
    category: 'Data Visualization',
    source: 'resume',
    summary:
      'Statistical visualization layer built on Matplotlib for heatmaps and distributions.',
    roleInAnalysis:
      'Streamlines visual exploration of skewness, outliers, cohort retention patterns, and feature relationships.',
    highlights: ['Distribution plots', 'Box plots', 'Heatmaps', 'Statistical styling'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'seaborn',
    span: 'standard',
  },
  {
    id: 'data-cleaning',
    name: 'Data Cleaning',
    category: 'Data Analysis',
    source: 'resume',
    summary:
      'Preparing raw datasets by resolving missing values, duplicates, formatting issues, and outliers.',
    roleInAnalysis:
      'Ensures every downstream summary statistic, chart, and regression model is built on dependable, consistent records.',
    highlights: ['Missing values', 'Deduplication', 'Validation', 'Formatting'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'cleaning',
    span: 'standard',
  },
  {
    id: 'statistical-analysis',
    name: 'Statistical Analysis',
    category: 'Data Analysis',
    source: 'resume',
    summary:
      'Descriptive statistics, Z-Score anomaly detection, and ANOVA group comparisons.',
    roleInAnalysis:
      'Grounds visual observations in measurable variation, spread, and group-difference testing rather than guesswork.',
    highlights: ['Mean & std dev', 'Z-Score method', 'ANOVA testing', 'Variance exploration'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'retail-sales-analysis',
    ],
    iconKey: 'statistics',
    span: 'standard',
  },
  {
    id: 'eda',
    name: 'Exploratory Data Analysis',
    category: 'Data Analysis',
    source: 'resume',
    summary:
      'Systematic discovery of patterns, skewness, missing values, and anomalies.',
    roleInAnalysis:
      'Forms the first disciplined step before modeling—clarifying data quality, distributions, and key hypotheses.',
    highlights: ['Distribution checks', 'Outlier discovery', 'Pattern identification', 'Data profiling'],
    relatedProjectSlugs: [
      'credit-card-fraud-detection',
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'eda',
    span: 'standard',
  },
  {
    id: 'scipy',
    name: 'SciPy',
    category: 'Statistics & Machine Learning',
    source: 'resume',
    summary:
      'Scientific Python library used for statistical tests including ANOVA group comparisons.',
    roleInAnalysis:
      'Supports statistical hypothesis testing and quantitative comparison in retail sales analysis.',
    highlights: ['ANOVA', 'Statistical testing', 'Hypothesis framing', 'Scientific computing'],
    relatedProjectSlugs: ['retail-sales-analysis'],
    iconKey: 'scipy',
    span: 'standard',
  },
  {
    id: 'linear-regression',
    name: 'Linear Regression',
    category: 'Statistics & Machine Learning',
    source: 'resume',
    summary:
      'Interpretable baseline regression for trend estimation and short-horizon forecasting.',
    roleInAnalysis:
      'Applied to explore directional movement in agricultural prices and retail sales trends while keeping limitations transparent.',
    highlights: ['Trend fitting', 'Forecasting baseline', 'Residual intuition', 'Interpretability'],
    relatedProjectSlugs: [
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'regression',
    span: 'standard',
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'Statistics & Machine Learning',
    source: 'resume',
    summary:
      'Python machine learning library used for regression modeling and workflow consistency.',
    roleInAnalysis:
      'Supports clean fitting and prediction workflows for agricultural price prediction and retail sales forecasting.',
    highlights: ['Linear models', 'Model fitting', 'Prediction API', 'Forecast workflows'],
    relatedProjectSlugs: [
      'agricultural-price-prediction',
      'retail-sales-analysis',
    ],
    iconKey: 'sklearn',
    span: 'standard',
  },
];

const categoryMeta: Array<{ id: string; title: string; description: string }> = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core scripting language powering end-to-end analytical workflows.',
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Structured SQL querying, joins, and reliable data retrieval.',
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    description: 'Data cleaning, transformation, reshaping, and numerical computing.',
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    description: 'Dashboards, spreadsheets, and statistical plotting for visual storytelling.',
  },
  {
    id: 'statistics-ml',
    title: 'Statistics & Machine Learning',
    description: 'Statistical methods, exploratory pattern discovery, and baseline forecasting.',
  },
];

export const skillCategories: SkillCategoryGroup[] = categoryMeta.map((meta) => ({
  ...meta,
  skills: skillItems.filter((item) => item.category === meta.title),
}));
