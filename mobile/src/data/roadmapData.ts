import { RoadmapDomain, RoadmapNode } from '../types/roadmap';

// Helper to create nodes
const createNode = (id: string, title: string, description: string, children: RoadmapNode[] = [], resources: any[] = []): RoadmapNode => ({
  id, title, description, children, resources, isCompleted: false, status: 'available'
});

export const ROADMAP_DATA: RoadmapDomain[] = [
  // --- ROLE BASED ROADMAPS ---
  {
    id: 'role-frontend',
    title: 'Frontend Developer',
    description: 'Build user interfaces for the web.',
    icon: 'desktop',
    color: '#FF6B6B',
    progress: 0,
    totalModules: 120,
    completedModules: 0,
    estimatedTime: '6 months',
    status: 'not_started',
    type: 'role',
    rootNode: createNode('fe-root', 'Frontend Developer', 'The Frontend Roadmap', [
      createNode('fe-internet', 'Internet', 'How it works', [
        createNode('fe-dns', 'DNS', 'Domain Name System', [], [
             { id: 'dns-yt', title: 'How DNS Works', url: 'https://www.youtube.com/watch?v=72snZctFFtA', type: 'video', platform: 'YouTube' }
        ]),
        createNode('fe-http', 'HTTP/HTTPS', 'Protocols'),
        createNode('fe-hosting', 'Hosting', 'Deploying sites')
      ]),
      createNode('fe-html', 'HTML', 'Structure of the web', [
        createNode('fe-html-basics', 'Basics', 'Tags, Attributes', [], [
            { id: 'html-mdn', title: 'HTML Basics', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML', type: 'article', platform: 'MDN' }
        ]),
        createNode('fe-seo', 'SEO', 'Search Engine Optimization'),
        createNode('fe-a11y', 'Accessibility', 'ARIA, Semantic HTML')
      ]),
      createNode('fe-css', 'CSS', 'Styling the web', [
        createNode('fe-css-basics', 'Basics', 'Selectors, Box Model', [], [
             { id: 'css-mdn', title: 'CSS Basics', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps', type: 'article', platform: 'MDN' }
        ]),
        createNode('fe-layout', 'Layouts', 'Flexbox, Grid', [], [
             { id: 'css-flex', title: 'Flexbox Froggy', url: 'https://flexboxfroggy.com/', type: 'article', platform: 'Interactive' }
        ]),
        createNode('fe-responsive', 'Responsive Design', 'Media Queries')
      ]),
      createNode('fe-js', 'JavaScript', 'Interactive web', [
        createNode('fe-js-syntax', 'Syntax', 'Variables, Functions'),
        createNode('fe-dom', 'DOM Manipulation', 'Selecting elements'),
        createNode('fe-fetch', 'Fetch API', 'Async/Await')
      ]),
      createNode('fe-frameworks', 'Frameworks', 'Modern Development', [
        createNode('fe-react', 'React', 'The most popular library'),
        createNode('fe-vue', 'Vue', 'Progressive framework'),
        createNode('fe-angular', 'Angular', 'Enterprise framework')
      ]),
      createNode('fe-build', 'Build Tools', 'Tooling', [
        createNode('fe-npm', 'Package Managers', 'npm, yarn, pnpm'),
        createNode('fe-bundlers', 'Bundlers', 'Vite, Webpack'),
        createNode('fe-git', 'Version Control', 'Git, GitHub')
      ])
    ])
  },
  {
    id: 'role-backend',
    title: 'Backend Developer',
    description: 'Server-side logic and databases.',
    icon: 'server',
    color: '#4ECDC4',
    progress: 0,
    totalModules: 100,
    completedModules: 0,
    estimatedTime: '8 months',
    status: 'not_started',
    type: 'role',
    rootNode: createNode('be-root', 'Backend Developer', 'Server Side', [
      createNode('be-os', 'OS & General Knowledge', 'Terminal, Process Mgmt'),
      createNode('be-lang', 'Pick a Language', 'Choose one', [
        createNode('be-node', 'Node.js', 'JS on server'),
        createNode('be-python', 'Python', 'Versatile'),
        createNode('be-go', 'Go', 'Performance')
      ]),
      createNode('be-db', 'Databases', 'Storage', [
        createNode('be-sql', 'Relational', 'PostgreSQL, MySQL'),
        createNode('be-nosql', 'NoSQL', 'MongoDB, Redis')
      ]),
      createNode('be-api', 'APIs', 'Communication', [
        createNode('be-rest', 'REST', 'Standard'),
        createNode('be-graphql', 'GraphQL', 'Flexible')
      ]),
      createNode('be-auth', 'Authentication', 'Security', [
        createNode('be-jwt', 'JWT', 'Tokens'),
        createNode('be-oauth', 'OAuth', 'Social Login')
      ])
    ])
  },
  {
    id: 'role-devops',
    title: 'DevOps',
    description: 'Operations, CI/CD, and Cloud.',
    icon: 'infinite',
    color: '#45B7D1',
    progress: 0,
    totalModules: 80,
    completedModules: 0,
    estimatedTime: '6 months',
    status: 'not_started',
    type: 'role',
    rootNode: createNode('do-root', 'DevOps', 'Operations', [
      createNode('do-linux', 'Linux', 'Command Line'),
      createNode('do-net', 'Networking', 'DNS, OSI Model'),
      createNode('do-cloud', 'Cloud Providers', 'AWS, Azure, GCP'),
      createNode('do-ci', 'CI/CD', 'GitHub Actions, Jenkins'),
      createNode('do-containers', 'Containers', 'Docker, Kubernetes')
    ])
  },
  {
    id: 'role-android',
    title: 'Android Developer',
    description: 'Mobile apps for Android.',
    icon: 'logo-android',
    color: '#3DDC84',
    progress: 0,
    totalModules: 90,
    completedModules: 0,
    estimatedTime: '6 months',
    status: 'not_started',
    type: 'role',
    rootNode: createNode('and-root', 'Android', 'Android Dev', [
      createNode('and-kotlin', 'Kotlin', 'Main Language'),
      createNode('and-android-sdk', 'Android SDK', 'Core components'),
      createNode('and-jetpack', 'Jetpack Compose', 'Modern UI'),
      createNode('and-arch', 'Architecture', 'MVVM, Clean Arch')
    ])
  },
  {
    id: 'role-ai',
    title: 'AI Engineer',
    description: 'Artificial Intelligence and ML.',
    icon: 'brain',
    color: '#9B59B6',
    progress: 0,
    totalModules: 150,
    completedModules: 0,
    estimatedTime: '12 months',
    status: 'not_started',
    type: 'role',
    rootNode: createNode('ai-root', 'AI Engineer', 'AI & ML', [
      createNode('ai-math', 'Mathematics', 'Linear Algebra, Calculus'),
      createNode('ai-python', 'Python', 'NumPy, Pandas'),
      createNode('ai-ml', 'Machine Learning', 'Supervised, Unsupervised'),
      createNode('ai-dl', 'Deep Learning', 'Neural Networks, PyTorch'),
      createNode('ai-nlp', 'NLP', 'Text Processing')
    ])
  },

  // --- SKILL BASED ROADMAPS ---
  {
    id: 'cs-core',
    title: 'Computer Science',
    description: 'The foundation of everything.',
    icon: 'hardware-chip',
    color: '#607D8B',
    progress: 0,
    totalModules: 100,
    completedModules: 0,
    estimatedTime: '6 months',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('cs-root', 'Computer Science', 'Core CS Concepts', [
      createNode('cs-lang', 'Pick a Language', 'Python, Java, C++, etc.', [
        createNode('cs-python', 'Python', 'Versatile and beginner friendly', [], [
          { id: 'py-org', title: 'Python.org', url: 'https://www.python.org/about/gettingstarted/', type: 'article', platform: 'Official Docs' },
          { id: 'py-fcc', title: 'Python for Beginners', url: 'https://www.youtube.com/watch?v=eWRfhZUzrAc', type: 'video', platform: 'YouTube' }
        ]),
        createNode('cs-java', 'Java', 'Enterprise standard', [], [
          { id: 'java-oracle', title: 'Java Tutorials', url: 'https://docs.oracle.com/javase/tutorial/', type: 'article', platform: 'Oracle' },
          { id: 'java-fcc', title: 'Java Full Course', url: 'https://www.youtube.com/watch?v=xk4_1vDrzzo', type: 'video', platform: 'YouTube' }
        ]),
        createNode('cs-cpp', 'C++', 'Performance and systems', [], [
            { id: 'cpp-learn', title: 'Learn C++', url: 'https://www.learncpp.com/', type: 'article', platform: 'LearnCpp' },
            { id: 'cpp-fcc', title: 'C++ Tutorial', url: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y', type: 'video', platform: 'YouTube' }
        ])
      ]),
      createNode('cs-ds', 'Data Structures', 'Storage and organization', [
        createNode('cs-arrays', 'Arrays & Linked Lists', 'Linear structures', [], [
            { id: 'ds-arr-gfg', title: 'Array Data Structure', url: 'https://www.geeksforgeeks.org/array-data-structure/', type: 'article', platform: 'GeeksforGeeks' },
            { id: 'ds-arr-yt', title: 'Arrays in Depth', url: 'https://www.youtube.com/watch?v=1dM1O-1P2bQ', type: 'video', platform: 'YouTube' }
        ]),
        createNode('cs-trees', 'Trees & Graphs', 'Hierarchical structures', [], [
            { id: 'ds-tree-gfg', title: 'Binary Tree', url: 'https://www.geeksforgeeks.org/binary-tree-data-structure/', type: 'article', platform: 'GeeksforGeeks' },
            { id: 'ds-graph-yt', title: 'Graph Algorithms', url: 'https://www.youtube.com/watch?v=tWVWeAqZ0UH', type: 'video', platform: 'YouTube' }
        ])
      ]),
      createNode('cs-algo', 'Algorithms', 'Sorting, Searching, etc.', [], [
          { id: 'algo-sort', title: 'Sorting Algorithms', url: 'https://www.geeksforgeeks.org/sorting-algorithms/', type: 'article', platform: 'GeeksforGeeks' },
          { id: 'algo-yt', title: 'Algorithms Course', url: 'https://www.youtube.com/watch?v=0IAPZzGSbME', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Master the fundamental building blocks.',
    icon: 'code-working',
    color: '#4caf50',
    progress: 0,
    totalModules: 50,
    completedModules: 0,
    estimatedTime: '3 months',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('dsa-root', 'DSA Roadmap', 'Master DSA', [
      createNode('arrays', 'Arrays', 'Contiguous memory', [
        createNode('array-basics', 'Basics', 'Intro to Arrays', [], [
          { id: 'r1', title: 'Arrays - GeeksforGeeks', url: 'https://www.geeksforgeeks.org/array-data-structure/', type: 'article', platform: 'GeeksforGeeks' },
          { id: 'r2', title: 'Array Data Structure', url: 'https://www.youtube.com/watch?v=1dM1O-1P2bQ', type: 'video', platform: 'YouTube' }
        ]),
        createNode('array-ops', 'Operations', 'Insert, Delete, Search', [], [
            { id: 'arr-op-gfg', title: 'Array Operations', url: 'https://www.geeksforgeeks.org/introduction-to-arrays/', type: 'article', platform: 'GeeksforGeeks' }
        ])
      ]),
      createNode('linked-list', 'Linked List', 'Nodes and pointers', [
        createNode('sll', 'Singly Linked List', 'One way traversal', [], [
            { id: 'sll-yt', title: 'Linked List Implementation', url: 'https://www.youtube.com/watch?v=vcQIFT79_50', type: 'video', platform: 'YouTube' }
        ]),
        createNode('dll', 'Doubly Linked List', 'Two way traversal', [], [
            { id: 'dll-gfg', title: 'Doubly Linked List', url: 'https://www.geeksforgeeks.org/doubly-linked-list/', type: 'article', platform: 'GeeksforGeeks' }
        ])
      ]),
      createNode('stacks', 'Stacks', 'LIFO', [], [
          { id: 'stack-yt', title: 'Stack Data Structure', url: 'https://www.youtube.com/watch?v=F1F2imiOJfk', type: 'video', platform: 'YouTube' }
      ]),
      createNode('queues', 'Queues', 'FIFO', [], [
          { id: 'queue-yt', title: 'Queue Data Structure', url: 'https://www.youtube.com/watch?v=XuCbpw6Bj1U', type: 'video', platform: 'YouTube' }
      ]),
      createNode('trees', 'Trees', 'Hierarchical data', [
        createNode('binary-tree', 'Binary Tree', 'Max 2 children', [], [
            { id: 'bt-yt', title: 'Binary Tree', url: 'https://www.youtube.com/watch?v=H5JubkIy_p8', type: 'video', platform: 'YouTube' }
        ]),
        createNode('bst', 'Binary Search Tree', 'Sorted tree', [], [
            { id: 'bst-yt', title: 'BST Implementation', url: 'https://www.youtube.com/watch?v=pYT9F8_LFTM', type: 'video', platform: 'YouTube' }
        ]),
        createNode('avl', 'AVL Tree', 'Self-balancing', [], [
             { id: 'avl-yt', title: 'AVL Trees', url: 'https://www.youtube.com/watch?v=jDM6_TnYIqE', type: 'video', platform: 'YouTube' }
        ])
      ]),
      createNode('graphs', 'Graphs', 'Nodes and Edges', [
        createNode('bfs', 'BFS', 'Breadth First Search', [], [
            { id: 'bfs-yt', title: 'BFS Algorithm', url: 'https://www.youtube.com/watch?v=oDqjPvD54Ss', type: 'video', platform: 'YouTube' }
        ]),
        createNode('dfs', 'DFS', 'Depth First Search', [], [
            { id: 'dfs-yt', title: 'DFS Algorithm', url: 'https://www.youtube.com/watch?v=7fujbpJ0LB4', type: 'video', platform: 'YouTube' }
        ])
      ])
    ])
  },
  {
    id: 'react',
    title: 'React',
    description: 'The library for web and native user interfaces.',
    icon: 'logo-react',
    color: '#61DAFB',
    progress: 0,
    totalModules: 30,
    completedModules: 0,
    estimatedTime: '2 months',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('react-root', 'React Roadmap', 'Learn React', [
      createNode('react-basics', 'Fundamentals', 'JSX, Components, Props', [], [
        { id: 'r-docs', title: 'Official React Docs', url: 'https://react.dev/learn', type: 'article', platform: 'React Docs' },
        { id: 'r-vid', title: 'React in 100 Seconds', url: 'https://www.youtube.com/watch?v=Tn6-PIqc4UM', type: 'video', platform: 'YouTube' }
      ]),
      createNode('react-hooks', 'Hooks', 'useState, useEffect', [
        createNode('usestate', 'useState', 'Managing state', [], [
            { id: 'hook-state', title: 'useState Hook', url: 'https://react.dev/reference/react/useState', type: 'article', platform: 'React Docs' }
        ]),
        createNode('useeffect', 'useEffect', 'Side effects', [], [
             { id: 'hook-effect', title: 'useEffect Hook', url: 'https://react.dev/reference/react/useEffect', type: 'article', platform: 'React Docs' }
        ])
      ]),
      createNode('react-router', 'Routing', 'React Router', [], [
          { id: 'rr-docs', title: 'React Router', url: 'https://reactrouter.com/en/main', type: 'article', platform: 'Official Docs' }
      ]),
      createNode('react-state', 'State Management', 'Redux, Context, Zustand', [], [
          { id: 'redux-yt', title: 'Redux Toolkit', url: 'https://www.youtube.com/watch?v=9zySeP5vH9c', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'system-design',
    title: 'System Design',
    description: 'Design scalable systems.',
    icon: 'server',
    color: '#9C27B0',
    progress: 0,
    totalModules: 25,
    completedModules: 0,
    estimatedTime: '2 months',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('sd-root', 'System Design', 'Scalability & Architecture', [
      createNode('sd-basics', 'Basics', 'Vertical vs Horizontal Scaling', [], [
          { id: 'sd-primer', title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'article', platform: 'GitHub' },
          { id: 'sd-gaurav', title: 'System Design Course', url: 'https://www.youtube.com/watch?v=XPDnVCmQGfQ', type: 'video', platform: 'YouTube' }
      ]),
      createNode('sd-lb', 'Load Balancers', 'Nginx, HAProxy', [], [
          { id: 'sd-lb-yt', title: 'Load Balancing', url: 'https://www.youtube.com/watch?v=K0Ta65OqQkY', type: 'video', platform: 'YouTube' }
      ]),
      createNode('sd-db', 'Databases', 'SQL vs NoSQL, Sharding, Replication', [], [
          { id: 'sd-db-yt', title: 'Database Scaling', url: 'https://www.youtube.com/watch?v=5EdjF9d5HQA', type: 'video', platform: 'YouTube' }
      ]),
      createNode('sd-caching', 'Caching', 'Redis, Memcached, CDN', [], [
          { id: 'sd-cache-yt', title: 'Caching Strategies', url: 'https://www.youtube.com/watch?v=U3RkDLtS7uY', type: 'video', platform: 'YouTube' }
      ]),
      createNode('sd-msg', 'Message Queues', 'Kafka, RabbitMQ', [], [
          { id: 'sd-mq-yt', title: 'Message Queues', url: 'https://www.youtube.com/watch?v=oKt_D37T3qA', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    description: 'JavaScript with syntax for types.',
    icon: 'logo-javascript', // closest
    color: '#3178C6',
    progress: 0,
    totalModules: 15,
    completedModules: 0,
    estimatedTime: '3 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('ts-root', 'TypeScript', 'Static Typing', [
      createNode('ts-basics', 'The Basics', 'Types, Interfaces', [], [
          { id: 'ts-docs', title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', type: 'article', platform: 'Official Docs' },
          { id: 'ts-yt', title: 'TypeScript Course', url: 'https://www.youtube.com/watch?v=2pZmKW9-I_k', type: 'video', platform: 'YouTube' }
      ]),
      createNode('ts-adv', 'Advanced Types', 'Generics, Utility Types', [], [
          { id: 'ts-gen', title: 'Generics', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html', type: 'article', platform: 'Official Docs' }
      ])
    ])
  },
  {
    id: 'sql',
    title: 'SQL',
    description: 'Structured Query Language.',
    icon: 'cube',
    color: '#003B57',
    progress: 0,
    totalModules: 20,
    completedModules: 0,
    estimatedTime: '4 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('sql-root', 'SQL Roadmap', 'Database Queries', [
      createNode('sql-basics', 'Basic Queries', 'SELECT, FROM, WHERE', [], [
          { id: 'sql-w3', title: 'SQL Tutorial', url: 'https://www.w3schools.com/sql/', type: 'article', platform: 'W3Schools' },
          { id: 'sql-yt', title: 'SQL Course', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', type: 'video', platform: 'YouTube' }
      ]),
      createNode('sql-joins', 'Joins', 'INNER, LEFT, RIGHT', [], [
          { id: 'sql-join-viz', title: 'Visual Join', url: 'https://sql-joins.leopard.in.ua/', type: 'article', platform: 'Interactive' }
      ]),
      createNode('sql-adv', 'Advanced', 'Indexing, Transactions', [], [
          { id: 'sql-idx', title: 'Indexing', url: 'https://use-the-index-luke.com/', type: 'article', platform: 'Use The Index Luke' }
      ])
    ])
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Interpreted, high-level and general-purpose.',
    icon: 'logo-python',
    color: '#3776AB',
    progress: 0,
    totalModules: 25,
    completedModules: 0,
    estimatedTime: '6 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('py-root', 'Python', 'Learn Python', [
      createNode('py-syntax', 'Syntax', 'Variables, Loops, Functions', [], [
          { id: 'py-basics', title: 'Python Basics', url: 'https://www.python.org/about/gettingstarted/', type: 'article', platform: 'Python.org' }
      ]),
      createNode('py-ds', 'Data Structures', 'Lists, Dicts, Tuples', [], [
           { id: 'py-list', title: 'Data Structures', url: 'https://docs.python.org/3/tutorial/datastructures.html', type: 'article', platform: 'Python Docs' }
      ]),
      createNode('py-oop', 'OOP', 'Classes, Inheritance', [], [
           { id: 'py-oop-yt', title: 'OOP in Python', url: 'https://www.youtube.com/watch?v=Ej_02ICOIgs', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'java',
    title: 'Java',
    description: 'Class-based, object-oriented programming.',
    icon: 'cafe',
    color: '#007396',
    progress: 0,
    totalModules: 30,
    completedModules: 0,
    estimatedTime: '8 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('java-root', 'Java', 'Java Roadmap', [
      createNode('java-basics', 'Basics', 'Syntax, Loops', [], [
          { id: 'java-w3', title: 'Java Tutorial', url: 'https://www.w3schools.com/java/', type: 'article', platform: 'W3Schools' }
      ]),
      createNode('java-oop', 'OOP', 'Polymorphism, Encapsulation', [], [
          { id: 'java-oop-yt', title: 'Java OOP', url: 'https://www.youtube.com/watch?v=bSrm9RXwBaI', type: 'video', platform: 'YouTube' }
      ]),
      createNode('java-adv', 'Advanced', 'Streams, Concurrency', [], [
           { id: 'java-streams', title: 'Java Streams', url: 'https://www.geeksforgeeks.org/stream-in-java/', type: 'article', platform: 'GeeksforGeeks' }
      ])
    ])
  },
  {
    id: 'aws',
    title: 'AWS',
    description: 'Amazon Web Services.',
    icon: 'cloud',
    color: '#FF9900',
    progress: 0,
    totalModules: 40,
    completedModules: 0,
    estimatedTime: '3 months',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('aws-root', 'AWS', 'Cloud Computing', [
      createNode('aws-core', 'Core Services', 'EC2, S3, RDS', [], [
          { id: 'aws-docs', title: 'AWS Documentation', url: 'https://aws.amazon.com/getting-started/', type: 'article', platform: 'AWS' },
          { id: 'aws-fcc', title: 'AWS Cloud Practitioner', url: 'https://www.youtube.com/watch?v=3hLmDS179YE', type: 'video', platform: 'YouTube' }
      ]),
      createNode('aws-security', 'Security', 'IAM, VPC', [], [
          { id: 'aws-iam', title: 'IAM Tutorial', url: 'https://www.youtube.com/watch?v=RkxrQVlXlxU', type: 'video', platform: 'YouTube' }
      ]),
      createNode('aws-serverless', 'Serverless', 'Lambda, API Gateway', [], [
          { id: 'aws-lambda', title: 'AWS Lambda', url: 'https://www.youtube.com/watch?v=E_IjDJElb74', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'docker',
    title: 'Docker',
    description: 'OS-level virtualization.',
    icon: 'logo-docker',
    color: '#2496ED',
    progress: 0,
    totalModules: 10,
    completedModules: 0,
    estimatedTime: '2 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('docker-root', 'Docker', 'Containerization', [
      createNode('docker-basics', 'Basics', 'Images, Containers', [], [
          { id: 'docker-docs', title: 'Get Started', url: 'https://docs.docker.com/get-started/', type: 'article', platform: 'Docker Docs' },
          { id: 'docker-yt', title: 'Docker Tutorial', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', type: 'video', platform: 'YouTube' }
      ]),
      createNode('docker-compose', 'Docker Compose', 'Multi-container apps', [], [
          { id: 'docker-compose-yt', title: 'Docker Compose', url: 'https://www.youtube.com/watch?v=HG6yksonoue', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'kubernetes',
    title: 'Kubernetes',
    description: 'Container orchestration.',
    icon: 'boat',
    color: '#326CE5',
    progress: 0,
    totalModules: 15,
    completedModules: 0,
    estimatedTime: '1 month',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('k8s-root', 'Kubernetes', 'K8s', [
      createNode('k8s-arch', 'Architecture', 'Nodes, Pods, Services', [], [
          { id: 'k8s-docs', title: 'Kubernetes Basics', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', type: 'article', platform: 'K8s Docs' },
          { id: 'k8s-yt', title: 'K8s Tutorial', url: 'https://www.youtube.com/watch?v=X48VuDVv0do', type: 'video', platform: 'YouTube' }
      ]),
      createNode('k8s-deploy', 'Deployment', 'Deployments, StatefulSets', [], [
           { id: 'k8s-dep-yt', title: 'K8s Deployments', url: 'https://www.youtube.com/watch?v=P2Z7_F8WpT8', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'graphql',
    title: 'GraphQL',
    description: 'Query language for APIs.',
    icon: 'logo-electron', // close enough
    color: '#E10098',
    progress: 0,
    totalModules: 12,
    completedModules: 0,
    estimatedTime: '2 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('gql-root', 'GraphQL', 'API Query Language', [
      createNode('gql-basics', 'Basics', 'Schema, Queries, Mutations', [], [
          { id: 'gql-docs', title: 'GraphQL Docs', url: 'https://graphql.org/learn/', type: 'article', platform: 'Official Docs' },
          { id: 'gql-yt', title: 'GraphQL Course', url: 'https://www.youtube.com/watch?v=ed8SzALpx1Q', type: 'video', platform: 'YouTube' }
      ]),
      createNode('gql-server', 'Server', 'Apollo Server, Resolvers', [], [
          { id: 'apollo-docs', title: 'Apollo Server', url: 'https://www.apollographql.com/docs/apollo-server/', type: 'article', platform: 'Apollo Docs' }
      ])
    ])
  },
  {
    id: 'vue',
    title: 'Vue',
    description: 'Progressive JavaScript Framework.',
    icon: 'logo-vue',
    color: '#4FC08D',
    progress: 0,
    totalModules: 25,
    completedModules: 0,
    estimatedTime: '6 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('vue-root', 'Vue.js', 'Learn Vue', [
      createNode('vue-basics', 'Essentials', 'Template Syntax, Reactivity', [], [
          { id: 'vue-docs', title: 'Vue Docs', url: 'https://vuejs.org/guide/introduction.html', type: 'article', platform: 'Vue Docs' },
          { id: 'vue-yt', title: 'Vue Crash Course', url: 'https://www.youtube.com/watch?v=qZXt1Aom3Cs', type: 'video', platform: 'YouTube' }
      ]),
      createNode('vue-comp', 'Components', 'Props, Events, Slots', [], [
          { id: 'vue-comp-yt', title: 'Vue Components', url: 'https://www.youtube.com/watch?v=G3e-CPo75dQ', type: 'video', platform: 'YouTube' }
      ])
    ])
  },
  {
    id: 'angular',
    title: 'Angular',
    description: 'Web application framework.',
    icon: 'logo-angular',
    color: '#DD0031',
    progress: 0,
    totalModules: 35,
    completedModules: 0,
    estimatedTime: '8 weeks',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('ng-root', 'Angular', 'Learn Angular', [
      createNode('ng-basics', 'Components', 'Templates, Decorators', [], [
          { id: 'ng-docs', title: 'Angular Docs', url: 'https://angular.io/docs', type: 'article', platform: 'Angular Docs' },
          { id: 'ng-yt', title: 'Angular Course', url: 'https://www.youtube.com/watch?v=3qBXWUpoPHo', type: 'video', platform: 'YouTube' }
      ]),
      createNode('ng-services', 'Services', 'Dependency Injection', [], [
          { id: 'ng-di', title: 'Dependency Injection', url: 'https://angular.io/guide/dependency-injection', type: 'article', platform: 'Angular Docs' }
      ])
    ])
  },
  {
    id: 'flutter',
    title: 'Flutter',
    description: 'UI toolkit for building native apps.',
    icon: 'phone-portrait',
    color: '#02569B',
    progress: 0,
    totalModules: 30,
    completedModules: 0,
    estimatedTime: '2 months',
    status: 'not_started',
    type: 'skill',
    rootNode: createNode('flutter-root', 'Flutter', 'Cross-platform Dev', [
      createNode('dart', 'Dart', 'Language basics', [], [
          { id: 'dart-docs', title: 'Dart Language', url: 'https://dart.dev/guides', type: 'article', platform: 'Dart Docs' },
          { id: 'dart-yt', title: 'Dart Tutorial', url: 'https://www.youtube.com/watch?v=Ej_Pcr4uC2Q', type: 'video', platform: 'YouTube' }
      ]),
      createNode('flutter-widgets', 'Widgets', 'Stateless vs Stateful', [], [
          { id: 'flutter-docs', title: 'Flutter Widgets', url: 'https://docs.flutter.dev/ui/widgets', type: 'article', platform: 'Flutter Docs' },
          { id: 'flutter-yt', title: 'Flutter Course', url: 'https://www.youtube.com/watch?v=pTJJsmejUOQ', type: 'video', platform: 'YouTube' }
      ])
    ])
  }
];
