// Predefined interview questions for each role
// NO AI is used to generate these - they are static

export type RoleKey = 
  | 'frontend'
  | 'backend'
  | 'fullstack'
  | 'data-analyst'
  | 'ml-engineer'
  | 'ui-ux'

export const ROLE_MAP: Record<string, RoleKey> = {
  'Frontend Developer': 'frontend',
  'Backend Developer': 'backend',
  'Full Stack Developer': 'fullstack',
  'Data Analyst': 'data-analyst',
  'Machine Learning Engineer': 'ml-engineer',
  'UI/UX Designer': 'ui-ux',
}

export const QUESTIONS: Record<RoleKey, string[]> = {
  frontend: [
    "Explain the difference between var, let, and const in JavaScript. When would you use each?",
    "What is the Virtual DOM and how does it improve performance in React?",
    "Describe the CSS Box Model. How do margin, padding, and border affect element sizing?",
    "What are closures in JavaScript? Give a practical example of when you'd use one.",
    "Explain the difference between == and === in JavaScript.",
    "What is event delegation and why is it useful?",
    "How would you optimize a React application that's rendering slowly?",
    "Explain the difference between controlled and uncontrolled components in React.",
    "What is CORS and how do you handle CORS errors in frontend applications?",
    "Describe the differences between CSS Grid and Flexbox. When would you choose one over the other?",
    "What are Web Vitals? Which metrics would you prioritize for a content-heavy website?",
    "You notice a component re-renders 50 times when it should render once. How do you debug this?",
    "Explain how you would implement infinite scrolling. What are the performance considerations?",
    "What is the difference between SSR, SSG, and CSR? When would you use each?",
    "Describe a challenging frontend bug you've solved. What was your debugging approach?"
  ],
  backend: [
    "Explain the difference between SQL and NoSQL databases. When would you choose each?",
    "What is the N+1 query problem? How do you solve it?",
    "Describe RESTful API design principles. What makes an API truly RESTful?",
    "Explain database indexing. When would you create an index and when would it hurt performance?",
    "What is the difference between authentication and authorization?",
    "How would you design a rate limiting system for an API?",
    "Explain ACID properties in databases. Why are they important?",
    "What are microservices? What are the tradeoffs compared to a monolithic architecture?",
    "How do you handle database migrations in production without downtime?",
    "Explain the difference between horizontal and vertical scaling.",
    "What is caching? Describe different caching strategies you've used.",
    "How would you design an API endpoint that needs to process 10,000 requests per second?",
    "What is database sharding? When would you implement it?",
    "Explain how you would implement a job queue system. What tools would you use?",
    "Describe a production incident you handled. What was the root cause and how did you fix it?"
  ],
  fullstack: [
    "How do you decide what logic belongs on the frontend vs backend?",
    "Explain the request-response cycle from browser to database and back.",
    "What is JWT authentication? How does it differ from session-based auth?",
    "Describe your approach to error handling across the full stack.",
    "How do you ensure type safety between frontend and backend?",
    "What is server-side rendering? What are its pros and cons?",
    "How would you implement real-time features in a web application?",
    "Explain database normalization. When might you denormalize data?",
    "What strategies do you use for API versioning?",
    "How do you handle file uploads in a full-stack application?",
    "Describe your testing strategy for a full-stack application.",
    "You're building a feature that shows live user count. Walk me through the architecture.",
    "How would you implement a search feature with autocomplete?",
    "Explain your deployment pipeline. How do you handle staging and production?",
    "What's the most complex full-stack feature you've built? Walk me through the challenges."
  ],
  'data-analyst': [
    "Explain the difference between INNER JOIN, LEFT JOIN, and FULL OUTER JOIN.",
    "What is data normalization and why is it important in analysis?",
    "How do you handle missing data in a dataset?",
    "Explain the difference between correlation and causation with an example.",
    "What is A/B testing? How do you determine statistical significance?",
    "Describe the ETL process. What tools have you used?",
    "How would you detect outliers in a dataset? When should you remove them?",
    "Explain the difference between descriptive, diagnostic, predictive, and prescriptive analytics.",
    "What is a data warehouse? How does it differ from a database?",
    "How do you validate data quality? What checks do you perform?",
    "Walk me through how you would analyze user churn for a subscription product.",
    "What visualization would you choose to show trends over time? Why?",
    "How do you communicate complex findings to non-technical stakeholders?",
    "Describe a situation where data contradicted a stakeholder's assumption. How did you handle it?",
    "What's the most impactful analysis you've done? What business decision did it influence?"
  ],
  'ml-engineer': [
    "Explain the bias-variance tradeoff. How do you balance them?",
    "What is overfitting? How do you prevent it?",
    "Describe the difference between supervised and unsupervised learning with examples.",
    "Explain gradient descent. What is the learning rate and how do you choose it?",
    "What evaluation metrics would you use for an imbalanced classification problem?",
    "Explain cross-validation. Why is it important?",
    "What is feature engineering? Give examples of feature transformations you've done.",
    "Describe the difference between bagging and boosting.",
    "How would you handle a dataset with millions of features?",
    "Explain how transformers work at a high level.",
    "What is the difference between batch, mini-batch, and stochastic gradient descent?",
    "How would you deploy a machine learning model to production?",
    "Walk me through how you would approach a new ML problem from data to deployment.",
    "Describe a time when your model performed well in development but poorly in production.",
    "What's the most challenging ML problem you've solved? What made it difficult?"
  ],
  'ui-ux': [
    "Explain the difference between UI and UX design.",
    "What is your design process from research to handoff?",
    "How do you conduct user research? What methods do you prefer?",
    "Explain the importance of information architecture.",
    "What accessibility considerations do you include in your designs?",
    "How do you handle stakeholder feedback that contradicts user research?",
    "Describe your approach to creating a design system.",
    "What is the difference between wireframes, mockups, and prototypes?",
    "How do you measure the success of a design?",
    "Explain Gestalt principles and how you apply them.",
    "Walk me through how you would redesign a checkout flow with high abandonment.",
    "How do you balance business goals with user needs?",
    "Describe your approach to responsive design.",
    "How do you prioritize features when you can't implement everything?",
    "Tell me about a design you're most proud of. What impact did it have?"
  ]
}

export function getQuestionsForRole(role: string): string[] {
  const roleKey = ROLE_MAP[role]
  if (!roleKey) {
    console.error(`Unknown role: ${role}`)
    return QUESTIONS.fullstack // fallback
  }
  return QUESTIONS[roleKey]
}
