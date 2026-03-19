const QUESTIONS = {
  'JavaScript': [
    { id: 1, question: 'What does `typeof null` return in JavaScript?', options: ['null', 'undefined', 'object', 'string'], answer: 2 },
    { id: 2, question: 'Which method adds an element to the END of an array?', options: ['unshift()', 'shift()', 'push()', 'pop()'], answer: 2 },
    { id: 3, question: 'What is a closure in JavaScript?', options: ['A loop structure', 'A function with access to outer scope variables', 'A type of object', 'A CSS property'], answer: 1 },
    { id: 4, question: 'What does `===` check in JavaScript?', options: ['Only value', 'Only type', 'Both value and type', 'Neither'], answer: 2 },
    { id: 5, question: 'Which keyword is used to declare a block-scoped variable?', options: ['var', 'let', 'const', 'Both let and const'], answer: 3 },
    { id: 6, question: 'What does `Promise.all()` do?', options: ['Runs promises sequentially', 'Runs all promises and waits for all to resolve', 'Returns the first resolved promise', 'Cancels all promises'], answer: 1 },
    { id: 7, question: 'What is the output of `[1,2,3].map(x => x * 2)`?', options: ['[1,2,3]', '[2,4,6]', '[3,6,9]', 'undefined'], answer: 1 },
    { id: 8, question: 'What is `async/await` built on top of?', options: ['Callbacks', 'Generators', 'Promises', 'Observables'], answer: 2 },
    { id: 9, question: 'What does the spread operator `...` do?', options: ['Creates a loop', 'Spreads array/object elements', 'Declares variables', 'Defines functions'], answer: 1 },
    { id: 10, question: 'What is event bubbling in JavaScript?', options: ['Events go from child to parent', 'Events go from parent to child', 'Events are blocked', 'Events fire multiple times'], answer: 0 }
  ],
  'Python': [
    { id: 1, question: 'Which data type is immutable in Python?', options: ['list', 'dict', 'tuple', 'set'], answer: 2 },
    { id: 2, question: 'What does `len()` return for an empty list?', options: ['null', 'undefined', '0', '-1'], answer: 2 },
    { id: 3, question: 'What is a generator in Python?', options: ['A class for creating objects', 'A function using yield to return values lazily', 'A built-in type', 'A decorator'], answer: 1 },
    { id: 4, question: 'Which library is used for data manipulation in Python?', options: ['NumPy', 'Pandas', 'Matplotlib', 'Requests'], answer: 1 },
    { id: 5, question: 'What does `dict.get(key, default)` do?', options: ['Raises KeyError if not found', 'Returns default if key not found', 'Deletes the key', 'Adds the key'], answer: 1 },
    { id: 6, question: 'What is list comprehension?', options: ['A way to comprehend lists', 'A concise way to create lists', 'A sorting method', 'A class method'], answer: 1 },
    { id: 7, question: 'What is `*args` in Python functions?', options: ['Keyword arguments', 'Variable positional arguments', 'Required arguments', 'Default arguments'], answer: 1 },
    { id: 8, question: 'Which OOP principle means "one name, multiple forms"?', options: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'], answer: 2 },
    { id: 9, question: 'What does `@property` decorator do?', options: ['Creates a class', 'Makes a method accessible as an attribute', 'Deletes a property', 'Imports a module'], answer: 1 },
    { id: 10, question: 'What is the difference between `deepcopy` and `copy`?', options: ['No difference', 'deepcopy copies nested objects too', 'copy is faster', 'deepcopy only copies one level'], answer: 1 }
  ],
  'Machine Learning': [
    { id: 1, question: 'What is overfitting in ML?', options: ['Model performs well on training, poorly on test', 'Model performs poorly everywhere', 'Model is too simple', 'Model has no parameters'], answer: 0 },
    { id: 2, question: 'Which algorithm is used for classification?', options: ['Linear Regression', 'K-Means', 'Logistic Regression', 'PCA'], answer: 2 },
    { id: 3, question: 'What does cross-validation help with?', options: ['Faster training', 'Better generalization estimate', 'More data', 'Fewer features'], answer: 1 },
    { id: 4, question: 'What is a confusion matrix used for?', options: ['Neural network visualization', 'Evaluating classification model performance', 'Data preprocessing', 'Feature selection'], answer: 1 },
    { id: 5, question: 'What does regularization do?', options: ['Increases model complexity', 'Reduces overfitting by penalizing large weights', 'Speeds up training', 'Increases accuracy always'], answer: 1 },
    { id: 6, question: 'Which distance metric is used in K-Nearest Neighbors?', options: ['Manhattan only', 'Euclidean only', 'Cosine only', 'Any distance metric'], answer: 3 },
    { id: 7, question: 'What is the bias-variance tradeoff?', options: ['Balance between model complexity and generalization', 'Balance between speed and accuracy', 'Balance between data and model', 'Not a real concept'], answer: 0 },
    { id: 8, question: 'What does PCA stand for?', options: ['Principal Component Analysis', 'Predictive Classification Algorithm', 'Probabilistic Cluster Analysis', 'Pattern Correlation Array'], answer: 0 },
    { id: 9, question: 'What is gradient descent?', options: ['An optimization algorithm to minimize loss', 'A data preprocessing technique', 'A type of neural network', 'A clustering method'], answer: 0 },
    { id: 10, question: 'What is a hyperparameter?', options: ['A parameter learned during training', 'A parameter set before training begins', 'A dataset feature', 'A performance metric'], answer: 1 }
  ],
  'SQL': [
    { id: 1, question: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'System Query Logic', 'Sequential Query Language'], answer: 0 },
    { id: 2, question: 'Which clause is used to filter rows?', options: ['GROUP BY', 'ORDER BY', 'WHERE', 'HAVING'], answer: 2 },
    { id: 3, question: 'What is an INNER JOIN?', options: ['Returns all rows from left table', 'Returns matched rows from both tables', 'Returns all rows from both tables', 'Returns unmatched rows'], answer: 1 },
    { id: 4, question: 'What does `COUNT(*)` return?', options: ['Sum of all values', 'Number of rows', 'Number of columns', 'Maximum value'], answer: 1 },
    { id: 5, question: 'Which constraint ensures unique values in a column?', options: ['PRIMARY KEY', 'FOREIGN KEY', 'UNIQUE', 'NOT NULL'], answer: 2 },
    { id: 6, question: 'What does GROUP BY do?', options: ['Sorts results', 'Groups rows with same values for aggregate functions', 'Filters rows', 'Joins tables'], answer: 1 },
    { id: 7, question: 'What is the difference between HAVING and WHERE?', options: ['No difference', 'HAVING filters after GROUP BY, WHERE filters rows', 'WHERE is faster', 'HAVING works on all rows'], answer: 1 },
    { id: 8, question: 'What does DISTINCT do in a SELECT?', options: ['Returns all rows', 'Returns only unique rows', 'Sorts rows', 'Counts rows'], answer: 1 },
    { id: 9, question: 'What is a subquery?', options: ['A fast query', 'A query inside another query', 'A stored procedure', 'A view'], answer: 1 },
    { id: 10, question: 'What does the LIMIT clause do?', options: ['Limits the number of columns', 'Limits the number of returned rows', 'Limits join depth', 'Limits string length'], answer: 1 }
  ],
  'React': [
    { id: 1, question: 'What is JSX?', options: ['JavaScript XML - syntax extension', 'A new programming language', 'A CSS framework', 'A database query language'], answer: 0 },
    { id: 2, question: 'What hook is used for side effects in React?', options: ['useState', 'useEffect', 'useContext', 'useRef'], answer: 1 },
    { id: 3, question: 'What is the virtual DOM?', options: ['The actual browser DOM', 'A lightweight JS copy of the real DOM', 'A CSS rendering engine', 'A server-side concept'], answer: 1 },
    { id: 4, question: 'What does `useState` return?', options: ['Only the state', 'Only the setter', 'State value and setter function', 'A promise'], answer: 2 },
    { id: 5, question: 'What is prop drilling?', options: ['Adding holes to props', 'Passing props through multiple nested components', 'A performance technique', 'A React hook'], answer: 1 },
    { id: 6, question: 'What is `useContext` used for?', options: ['Making API calls', 'Accessing context values without prop drilling', 'Managing local state', 'Creating effects'], answer: 1 },
    { id: 7, question: 'What is React.memo()?', options: ['Memorizes API responses', 'Prevents re-render if props unchanged', 'A memory management hook', 'Creates memoized values'], answer: 1 },
    { id: 8, question: 'What is the key prop used for in lists?', options: ['Styling elements', 'Uniquely identifying elements for efficient re-rendering', 'Accessibility', 'Animation'], answer: 1 },
    { id: 9, question: 'What does `useReducer` help with?', options: ['Network requests', 'Complex state logic with multiple sub-values', 'DOM manipulation', 'Animations'], answer: 1 },
    { id: 10, question: 'What is React Router used for?', options: ['State management', 'Client-side routing in SPAs', 'API calls', 'Styling'], answer: 1 }
  ],
  'Data Analysis': [
    { id: 1, question: 'What does EDA stand for?', options: ['Extended Data Analysis', 'Exploratory Data Analysis', 'Efficient Data Algorithms', 'External Data Aggregation'], answer: 1 },
    { id: 2, question: 'Which Pandas method shows first 5 rows?', options: ['.tail()', '.first()', '.head()', '.show()'], answer: 2 },
    { id: 3, question: 'What is correlation?', options: ['Causation between variables', 'Statistical relationship between two variables', 'A type of regression', 'Data cleaning method'], answer: 1 },
    { id: 4, question: 'What does `.dropna()` do in Pandas?', options: ['Drops all data', 'Removes rows with missing values', 'Fills missing values', 'Sorts data'], answer: 1 },
    { id: 5, question: 'What chart type is best for showing distribution?', options: ['Line chart', 'Bar chart', 'Histogram', 'Pie chart'], answer: 2 },
    { id: 6, question: 'What is an outlier?', options: ['A data type', 'A data point far from other observations', 'A chart element', 'A normalization method'], answer: 1 },
    { id: 7, question: 'What does pivot_table() do in Pandas?', options: ['Rotates the DataFrame 90 degrees', 'Creates a summary table with aggregated data', 'Filters rows', 'Joins DataFrames'], answer: 1 },
    { id: 8, question: 'What is standard deviation?', options: ['The average value', 'Maximum minus minimum', 'Measure of data spread from mean', 'The median value'], answer: 2 },
    { id: 9, question: 'What is feature engineering?', options: ['Building hardware features', 'Creating new features from existing data', 'Selecting a database', 'Writing queries'], answer: 1 },
    { id: 10, question: 'What does `.groupby()` do in Pandas?', options: ['Groups rows by column values for aggregation', 'Sorts the DataFrame', 'Merges DataFrames', 'Reshapes data'], answer: 0 }
  ],
  'Docker': [
    { id: 1, question: 'What is a Docker container?', options: ['A virtual machine', 'A lightweight isolated runtime environment', 'A cloud service', 'A programming language'], answer: 1 },
    { id: 2, question: 'What is a Dockerfile?', options: ['A config file for Docker Compose', 'A text file with instructions to build a Docker image', 'A Docker network config', 'A volume definition'], answer: 1 },
    { id: 3, question: 'What command builds a Docker image?', options: ['docker run', 'docker build', 'docker create', 'docker compose'], answer: 1 },
    { id: 4, question: 'What is Docker Compose used for?', options: ['Building single containers', 'Defining and running multi-container apps', 'Container monitoring', 'Security scanning'], answer: 1 },
    { id: 5, question: 'What is the difference between image and container?', options: ['Same thing', 'Image is a blueprint; container is a running instance', 'Container is stored; image runs', 'Images are faster'], answer: 1 },
    { id: 6, question: 'What does `docker pull` do?', options: ['Uploads an image', 'Downloads an image from registry', 'Removes an image', 'Starts a container'], answer: 1 },
    { id: 7, question: 'What is a Docker volume?', options: ['A Docker network', 'Persistent data storage for containers', 'A container type', 'A cloud storage service'], answer: 1 },
    { id: 8, question: 'What does `EXPOSE` do in a Dockerfile?', options: ['Opens a port on the host', 'Documents which port the container listens on', 'Starts a service', 'Enables authentication'], answer: 1 },
    { id: 9, question: 'What is Docker Hub?', options: ['A Docker CLI tool', 'A public registry for Docker images', 'A container orchestrator', 'A monitoring service'], answer: 1 },
    { id: 10, question: 'What does `docker-compose up -d` do?', options: ['Stops all containers', 'Starts services in detached mode', 'Builds images only', 'Removes volumes'], answer: 1 }
  ],
  'Figma': [
    { id: 1, question: 'What is Figma primarily used for?', options: ['Backend development', 'UI/UX design and prototyping', 'Data analysis', 'Video editing'], answer: 1 },
    { id: 2, question: 'What is an Auto Layout in Figma?', options: ['Automatic image generation', 'A feature for responsive component sizing', 'A grid system', 'A plugin'], answer: 1 },
    { id: 3, question: 'What are components in Figma?', options: ['Code files', 'Reusable design elements', 'Color styles', 'Export settings'], answer: 1 },
    { id: 4, question: 'What does the prototype tab in Figma allow?', options: ['Writing code', 'Creating interactive flows between frames', 'Exporting CSS', 'Managing versions'], answer: 1 },
    { id: 5, question: 'What is a frame in Figma?', options: ['An image container', 'A container for designing screens/artboards', 'A font style', 'A color palette'], answer: 1 },
    { id: 6, question: 'What is a design token?', options: ['A Figma plugin', 'A reusable design value (color, spacing, font)', 'A prototype connector', 'A vector shape'], answer: 1 },
    { id: 7, question: 'What does "Inspect" mode in Figma show developers?', options: ['Design history', 'CSS properties, measurements, and assets', 'Team comments', 'Version history'], answer: 1 },
    { id: 8, question: 'What is the difference between groups and frames in Figma?', options: ['No difference', 'Frames have more layout control and support auto layout', 'Groups are better for design', 'Frames cannot be resized'], answer: 1 },
    { id: 9, question: 'What is a constraint in Figma?', options: ['A limitation', 'How elements resize relative to their parent frame', 'A plugin restriction', 'A prototype setting'], answer: 1 },
    { id: 10, question: 'What does FigJam offer?', options: ['Advanced prototyping', 'Online whiteboarding and brainstorming', 'Code generation', '3D design'], answer: 1 }
  ]
};

// GET /api/assessment/questions/:skill
const getQuestions = (req, res) => {
  const { skill } = req.params;
  const skillKey = Object.keys(QUESTIONS).find(k => k.toLowerCase() === skill.toLowerCase());
  if (!skillKey) {
    // Return generic tech questions for unknown skills
    return res.json({
      success: true,
      skill: skill,
      questions: QUESTIONS['JavaScript'].map(q => ({ id: q.id, question: q.question, options: q.options }))
    });
  }
  const questions = QUESTIONS[skillKey].map(q => ({ id: q.id, question: q.question, options: q.options }));
  res.json({ success: true, skill: skillKey, questions });
};

// GET /api/assessment/available-skills
const getAvailableSkills = (req, res) => {
  res.json({ success: true, skills: Object.keys(QUESTIONS) });
};

// POST /api/assessment/score
const scoreAssessment = (req, res) => {
  const { skill, answers } = req.body;
  // answers = [{ questionId, selectedOption }]
  if (!skill || !answers) return res.status(400).json({ success: false, error: 'Missing skill or answers' });

  const skillKey = Object.keys(QUESTIONS).find(k => k.toLowerCase() === skill.toLowerCase()) || 'JavaScript';
  const questions = QUESTIONS[skillKey];
  let correct = 0;

  answers.forEach(ans => {
    const q = questions.find(q => q.id === ans.questionId);
    if (q && q.answer === ans.selectedOption) correct++;
  });

  const total = questions.length;
  const scorePercent = Math.round((correct / total) * 100);
  let level = 'Beginner';
  if (scorePercent >= 76) level = 'Advanced';
  else if (scorePercent >= 41) level = 'Intermediate';

  res.json({
    success: true,
    data: {
      skill: skillKey,
      score: scorePercent,
      correct,
      total,
      level,
      message: level === 'Advanced' ? '🔥 Excellent! You have strong knowledge.' :
                level === 'Intermediate' ? '⚡ Good progress! Keep practicing.' :
                '📚 You need more study in this area.'
    }
  });
};

module.exports = { getQuestions, getAvailableSkills, scoreAssessment };
