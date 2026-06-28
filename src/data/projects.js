// ============================================================
// EDIT THIS FILE TO ADD / UPDATE YOUR PROJECTS
// Add as many projects as you want — the grid handles them all
// ============================================================

import { image } from "framer-motion/client";

export const projects = [
  {
    id: 1,
    title: 'Employee HR Analytics SQL',
    description:
      'Analyzed employee workforce data using SQL to discover HR insights including department trends, salary patterns, employee distribution and workforce analytics.',
   
    technologies: ["SQL","MySQL","Data Analytics"],
    features: ["Employee data analysis","Department insights","Salary analysis","Business KPI queries"
    ],
    metrics: {
      records: '500+ Employee dataset',
      queries: '20+ SQL queries',
    },
    github: 'https://github.com/GauravRawat1/employee-hr-analytics-sql',
    demo: null, // Replace with live demo URL
    image: "/assets/images/hr.png",
    status: 'completed', // 'completed' | 'in-progress'
  },
  {
    id: 2,
    title: 'Ecommerce SQL Analytics',
    description:
      'Performed SQL analysis on ecommerce data to identify customer behaviour, sales trends, product performance and business insights.',
   
    technologies: ["SQL","MySQL","Database"],
    features: [
      "Sales analysis","Customer analysis","Revenue insights","Product performance"
    ],
    metrics: {
      dataset: '1000+ records',
      tables:"Multiple tables",
      queries:"25+ queries"
    },
    github: 'https://github.com/GauravRawat1/ecommerce-sql-analytics',
    demo: null,
    image:"/assets/images/ecommerce.png",
    status: 'completed',
  },
  {
    id: 3,
    title: 'Online Store Sales Analysis',
    description:
      'Analyzed online store sales data to understand revenue patterns, customer purchasing behaviour and product performance using analytical techniques.',
    
    technologies:["Python","Pandas","Excel","Visualization"],
    features: [
      "Data cleaning","Sales trend analysis","Customer insights","Business reporting"
    ],
    metrics: {
      dataset: '300+ sales transactions',
      analysis:"Sales dataset",
      focus:"Business insights",
      
    },
    github: 'https://github.com/GauravRawat1/online-store-sales-analysis',
    demo: null,
    image:"/assets/images/store.png",
    status: 'completed',
  },
  {
    id: 4,
    title: 'Netflix Data Analysis',
    description:
      'Explored Netflix dataset to analyze content trends, genre distribution, release patterns and insights about movies and TV shows.',
    
    technologies:["Python","Pandas","EDA","Visualization"],
    features: ["Data exploration","Data cleaning","Trend analysis","Visualization"
    ],
    metrics: {
      dataset: '8,800+ Netflix titles',
      analysis:"Exploratory analysis",
    },
    github: 'https://github.com/GauravRawat1/netflix-data-analysis',
    demo: null,
    image:"/assets/images/netflix.png",
    status: 'completed',
  },
 {
    id: 5,
    title: 'Employee Performance Analysis',
    description:
      "Analyzed employee performance data to identify productivity patterns, performance trends and factors influencing workforce efficiency.",
    
    technologies:["Python","Pandas","Numpy","Data Visualization"],
    features: ["Performance analysis","Data exploration","Pattern identification","Insights generation"
    ],
    metrics: {
      focus:"HR analytics"
    },
    github: 'https://github.com/GauravRawat1/employee-performance-analysis',
    demo: null,
    image:"/assets/images/performance.png",
    status: 'completed',
  },
]
