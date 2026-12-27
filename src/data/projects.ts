export type ProjectDomain =
  | 'anomaly-detection'
  | 'forecasting'
  | 'retail-analytics';

export type ProjectVisualKey = 'fraud' | 'agriculture' | 'retail';

export interface ProjectComparisonProfile {
  primaryGoal: string;
  coreTechnique: string;
  dataGranularity: string;
  statisticalFocus: string;
  visualizationFocus: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  datasetInfo: {
    status: string;
    description: string;
    demoNote: string;
  };
  domain: ProjectDomain;
  domainLabel: string;
  visualKey: ProjectVisualKey;
  technologies: string[];
  methodology: string[];
  analysisProcess: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  findingsNote: string;
  limitations: string[];
  conclusion: string;
  comparison: ProjectComparisonProfile;
  route: string;
  labDemoKey: 'fraud-detection' | 'agri-forecast' | 'retail-cohort';
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: 'credit-card-fraud-detection',
    number: '01',
    slug: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection & Transaction Analysis',
    shortTitle: 'Credit Card Fraud Detection',
    summary:
      'Analysed credit card transaction data to identify patterns and potentially suspicious transactions using EDA, statistical analysis, data visualization, and the Z-score method.',
    overview:
      'An exploratory and statistical analysis project focused on identifying unusual credit card transaction values using Python, distribution analysis, and Z-Score standardization.',
    problemStatement:
      'Credit card transaction datasets contain predominantly routine transactions alongside a much smaller set of unusual amounts. Manual inspection does not scale, so statistical framing helps surface candidate records that deserve closer review.',
    objectives: [
      'Explore transaction amount distributions and summary statistics using EDA.',
      'Visualize spread, skewness, and potential outliers across records.',
      'Apply the Z-Score method (Z = (X - Mean) / Standard Deviation) to flag statistically unusual transactions.',
      'Document why statistical flagging supports—rather than replaces—domain fraud verification.',
    ],
    datasetInfo: {
      status: 'Awaiting original project dataset documentation',
      description:
        'Original transaction dataset file and source schema have not yet been attached to this portfolio repository.',
      demoNote:
        'The interactive lab below loads clearly labeled synthetic demonstration transactions or lets you upload your own local CSV file for browser-only exploration.',
    },
    domain: 'anomaly-detection',
    domainLabel: 'Anomaly Detection',
    visualKey: 'fraud',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'EDA',
      'Statistical Analysis',
    ],
    methodology: [
      'Cleaned and profiled numeric transaction values with Pandas and NumPy.',
      'Evaluated distribution shape, central tendency, and dispersion.',
      'Computed standardized Z-Scores relative to the dataset mean and standard deviation.',
      'Flagged records exceeding configurable threshold cutoffs for closer visual inspection.',
    ],
    analysisProcess: [
      {
        step: '01',
        title: 'Data Profiling & Cleaning',
        detail: 'Inspect schema, missing values, duplicates, and basic numeric range checks.',
      },
      {
        step: '02',
        title: 'Exploratory Distribution Analysis',
        detail: 'Plot histograms and summary statistics to observe baseline spending patterns.',
      },
      {
        step: '03',
        title: 'Z-Score Standardization',
        detail: 'Measure how many standard deviations each transaction sits away from the mean.',
      },
      {
        step: '04',
        title: 'Candidate Review & Interpretation',
        detail: 'Isolate flagged transactions visually while documenting legitimate high-value caveats.',
      },
    ],
    findingsNote:
      'Verified quantitative outcomes (precision, recall, or flagged transaction counts from the original notebook) are awaiting project documentation and are intentionally not fabricated here.',
    limitations: [
      'Z-Score alone does not prove a transaction is fraudulent; legitimate large purchases also produce elevated Z-Scores.',
      'Assumes an approximately symmetric distribution; heavily skewed amounts can inflate false-positive flags.',
      'Ignores contextual signals such as merchant category, location shifts, velocity, or cardholder history.',
    ],
    conclusion:
      'This project demonstrates how exploratory analysis paired with transparent statistical thresholds helps surface unusual observations responsibly—forming a clean baseline before introducing supervised anomaly models.',
    comparison: {
      primaryGoal: 'Flag statistically unusual transaction amounts',
      coreTechnique: 'Z-Score Standardization + EDA',
      dataGranularity: 'Transaction-level records',
      statisticalFocus: 'Mean, standard deviation, outlier spread',
      visualizationFocus: 'Distribution histograms & anomaly scatter plots',
    },
    route: '/projects/credit-card-fraud-detection',
    labDemoKey: 'fraud-detection',
    featured: true,
  },
  {
    id: 'agricultural-price-prediction',
    number: '02',
    slug: 'agricultural-price-prediction',
    title: 'Agricultural Market Price Forecasting',
    shortTitle: 'Agricultural Price Forecasting',
    summary:
      'Analysed historical tomato market prices to understand price trends and patterns, building a Linear Regression model to forecast market prices for the next seven days.',
    overview:
      'Bridging Agricultural Engineering domain intuition with Python analytics, this project examines historical tomato price movements and evaluates a Linear Regression approach toward a seven-day forecasting objective.',
    problemStatement:
      'Tomato market prices fluctuate over short windows due to supply, weather, and seasonal dynamics. Exploring historical trends helps illustrate how baseline regression captures directional movement—and where simpler models break down.',
    objectives: [
      'Explore historical tomato price patterns and volatility using EDA and visualization.',
      'Structure sequential time-indexed observations for short-horizon forecasting.',
      'Fit a baseline Linear Regression model targeting a seven-day forecast window.',
      'Clearly communicate model assumptions and real-world agricultural limitations.',
    ],
    datasetInfo: {
      status: 'Awaiting original market dataset documentation',
      description:
        'Verified source market records and exact date range have not yet been attached to this portfolio repository.',
      demoNote:
        'The interactive explorer below uses clearly labeled illustrative sample prices so you can adjust trend and noise parameters to inspect how Linear Regression responds.',
    },
    domain: 'forecasting',
    domainLabel: 'Time-Series Forecasting',
    visualKey: 'agriculture',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Linear Regression',
    ],
    methodology: [
      'Organized sequential market prices chronologically for trend inspection.',
      'Analyzed spread and short-term fluctuations with Matplotlib and Seaborn.',
      'Applied Linear Regression via Scikit-learn over elapsed time index.',
      'Projected a seven-day illustrative horizon while highlighting uncertainty.',
    ],
    analysisProcess: [
      {
        step: '01',
        title: 'Historical Series Inspection',
        detail: 'Check chronological ordering, missing trading days, and price range boundaries.',
      },
      {
        step: '02',
        title: 'Trend & Volatility Visualization',
        detail: 'Compare day-to-day movement and identify directional phases across the series.',
      },
      {
        step: '03',
        title: 'Linear Regression Baseline',
        detail: 'Estimate slope and intercept to represent the average linear price trajectory.',
      },
      {
        step: '04',
        title: '7-Day Horizon Exploration',
        detail: 'Extend the trend line forward while framing real-world exogenous factors.',
      },
    ],
    findingsNote:
      'Verified error metrics (e.g., MAE, RMSE, R²) from the original notebook are awaiting project documentation and are intentionally omitted.',
    limitations: [
      'Sample explorer outputs are purely illustrative and do not represent live agricultural market prices.',
      'Linear Regression assumes a constant directional slope and cannot model sudden weather shocks, harvests, or supply disruptions.',
      'A univariate time index ignores rainfall, transport cost, mandi arrivals, and regional demand shifts.',
    ],
    conclusion:
      'Combining domain curiosity from Agricultural Engineering with transparent regression modeling clarifies both the usefulness of interpretable baselines and the need for multi-factor forecasting in real commodity markets.',
    comparison: {
      primaryGoal: 'Short-horizon directional tomato price forecasting',
      coreTechnique: 'Linear Regression + Time-Series EDA',
      dataGranularity: 'Daily commodity price observations',
      statisticalFocus: 'Slope, intercept, trend deviation',
      visualizationFocus: 'Historical series with 7-day forecast line',
    },
    route: '/projects/agricultural-price-prediction',
    labDemoKey: 'agri-forecast',
    featured: true,
  },
  {
    id: 'retail-sales-analysis',
    number: '03',
    slug: 'retail-sales-analysis',
    title: 'Retail Sales & Customer Cohort Analysis',
    shortTitle: 'Retail Sales & Cohort Analysis',
    summary:
      'Analysed retail sales performance, customer retention, and business trends using cohort analysis, ANOVA for statistical comparison, and Linear Regression for sales forecasting.',
    overview:
      'An integrated retail analytics study uniting revenue trend exploration, customer cohort retention analysis, ANOVA group comparison, and Linear Regression forecasting.',
    problemStatement:
      'Aggregate revenue totals can mask changes in customer repeat behavior. Segmenting customers by acquisition cohort and applying statistical group comparisons reveals whether performance is driven by retention or short-term volume.',
    objectives: [
      'Visualize retail sales trends and revenue movement over time.',
      'Group customers into acquisition cohorts to inspect retention patterns.',
      'Explain and apply ANOVA concepts to compare differences across customer segments or periods.',
      'Explore baseline sales forecasting using Linear Regression.',
    ],
    datasetInfo: {
      status: 'Awaiting original retail dataset documentation',
      description:
        'Original transaction log and customer identifier schema have not yet been attached to this portfolio repository.',
      demoNote:
        'The interactive dashboard below uses clearly labeled synthetic retail data so recruiters can filter segments, inspect a cohort heatmap, and explore trend forecasting.',
    },
    domain: 'retail-analytics',
    domainLabel: 'Retail Analytics',
    visualKey: 'retail',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'SciPy',
      'Scikit-learn',
    ],
    methodology: [
      'Structured retail transactions by period and customer acquisition cohort.',
      'Built retention matrices to compare repeat engagement across consecutive periods.',
      'Applied ANOVA concepts with SciPy to evaluate variance across groups.',
      'Fit a Linear Regression trend line to visualize directional sales movement.',
    ],
    analysisProcess: [
      {
        step: '01',
        title: 'Revenue Trend Aggregation',
        detail: 'Summarize transaction volume and sales values across consistent time intervals.',
      },
      {
        step: '02',
        title: 'Cohort Segmentation',
        detail: 'Assign each customer to a starting cohort and track period-over-period return patterns.',
      },
      {
        step: '03',
        title: 'ANOVA Group Comparison',
        detail: 'Compare between-group variance against within-group variance using SciPy concepts.',
      },
      {
        step: '04',
        title: 'Baseline Sales Forecasting',
        detail: 'Overlay a Linear Regression line to explore directional continuity over future periods.',
      },
    ],
    findingsNote:
      'Verified retention percentages, p-values, and revenue totals from the original project notebook are awaiting documentation and are intentionally not fabricated.',
    limitations: [
      'Dashboard visuals use synthetic demonstration records strictly to illustrate cohort heatmaps and forecasting mechanics.',
      'ANOVA tests assume independence and comparable variance across groups; real retail seasons can violate these assumptions.',
      'Linear trend forecasting does not automatically capture holiday spikes, promotions, or inventory constraints.',
    ],
    conclusion:
      'This project demonstrates a balanced retail analytics mindset—pairing customer-centric cohort storytelling with statistical comparison and interpretable trend forecasting.',
    comparison: {
      primaryGoal: 'Understand sales trends, retention & group differences',
      coreTechnique: 'Cohort Matrix + ANOVA + Linear Regression',
      dataGranularity: 'Customer-period & monthly sales aggregates',
      statisticalFocus: 'Between-group vs within-group variance (ANOVA)',
      visualizationFocus: 'Revenue trend charts & cohort retention heatmap',
    },
    route: '/projects/retail-sales-analysis',
    labDemoKey: 'retail-cohort',
    featured: true,
  },
];
