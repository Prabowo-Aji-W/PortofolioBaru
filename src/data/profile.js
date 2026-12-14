/**
 * PROFILE DATA
 * ------------------------------------------------------------------
 * Edit this file to update your personal information.
 *
 * Asset paths are relative to the /public folder (no leading slash needed).
 * Leave a value as `null` while it is not available yet: the website shows
 * a tidy placeholder instead of a broken image or a dead link.
 *
 * Text values can be a plain string (English) or, later, an object such as
 * { en: '...', id: '...' } to add an Indonesian translation.
 */
export const profile = {
  name: 'Prabowo Aji Wicaksono',
  initials: 'PA',
  greeting: "Hello, I'm",
  role: 'Aspiring Data Analyst | Informatics Student',
  titles: ['Informatics Student', 'Aspiring Data Analyst', 'Data Science Enthusiast'],
  summary:
    'An Informatics student passionate about Data Analytics, Data Science, and Data Engineering. Interested in transforming raw data into meaningful insights through data analysis, machine learning, and modern data technologies.',

  // Profile photo. Put profile.jpg in public/images/profile/ and set:
  // photo: 'images/profile/profile.jpg',
  photo: 'images/profile/profile.jpg',

  // CV file. Put cv.pdf in public/documents/ and set:
  // cv: 'documents/cv.pdf',
  cv: null,

  education: {
    degree: 'Bachelor of Informatics (S1 Informatika)',
    university: 'Universitas Pignatelli Triputra',
    shortName: 'UPITRA',
    faculty: 'Faculty of Science and Technology',
    concentration: 'Data Analysis',
  },

  about: [
    'I am an Informatics undergraduate at Universitas Pignatelli Triputra (UPITRA), Faculty of Science and Technology, with a concentration in Data Analysis. My studies give me a foundation in programming, databases, and computational thinking, which I apply to working with data.',
    'I am drawn to Data Analytics and Data Science because they turn raw, messy data into answers that people can act on. Through my academic projects I have cleaned, explored, and analyzed real datasets, from cryptocurrency market data to transportation transaction records, and communicated the findings through clear visualizations.',
    'Beyond analysis, I am building skills in Machine Learning and Data Engineering: training and evaluating predictive models, applying time series forecasting, and designing automated pipelines that ingest, validate, and transform data with modern tools.',
    'My goal is to grow into a professional Data Analyst, Data Scientist, or Data Engineer who helps organizations make better decisions with reliable, well-engineered data.',
  ],

  /**
   * Highlight statistics shown in the About section.
   * value: null     -> shows a placeholder ("—") until you fill it in
   * value: 'auto'   -> counts the entries in the matching data file
   * value: '5+'     -> shows exactly what you write
   *
   * "source" tells 'auto' what to count: projects | technologies | certificates | organizations
   */
  stats: [
    { label: 'Academic Projects', value: null, source: 'projects' },
    { label: 'Technologies', value: null, source: 'technologies' },
    { label: 'Certifications', value: 'auto', source: 'certificates' },
    { label: 'Organizational Experiences', value: null, source: 'organizations' },
  ],

  /**
   * Contact form delivery.
   * - Set formEndpoint to a form service URL (e.g. https://formspree.io/f/xxxx)
   *   to receive messages directly.
   * - If formEndpoint is null but an email is set in socialLinks.js, the form
   *   opens the visitor's email app with the message pre-filled.
   */
  contact: {
    formEndpoint: null,
  },
};
