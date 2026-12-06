import {
  Palette,
  Globe,
  Laptop,
  Rocket,
  Wrench,
  Building2,
  Briefcase,
  Store,
  Landmark,
  Target,
  LayoutDashboard,
  FileText,
  Users,
  Database,
  Cloud,
  ShieldCheck,
  Bug,
  Search,
  PenTool,
  Settings,
  ShoppingCart,
  User,
  TrendingUp,
  ShoppingBag,
  Workflow,
} from "lucide-react";

/* =====================================================
   NEW MEGA MENU DATA (used by Navbar + MegaMenu)

   Structure:
   megaMenus[type] = {
     title, listLabel, allLabel, allLink,
     categories: [
       {
         id, title, icon, accent,
         sections: [ { title?, items: [ { title, description, link, badge? } ] } ],
         featured: { label, title, description, button, link }
       }
     ]
   }
===================================================== */

export const megaMenus = {
  /* ---------------------------------------------------
     SERVICES
  --------------------------------------------------- */
  services: {
    title: "Services",
    listLabel: "Our services",
    allLabel: "Explore all services",
    allLink: "/services",
    categories: [
      {
        id: "ui-ux",
        title: "UI/UX Design",
        icon: Palette,
        accent: "#7c3aed",
        sections: [
          {
            items: [
              {
                title: "User Research",
                description: "Understand your users before building products.",
                link: "/services/ui-ux",
              },
              {
                title: "Wireframing",
                description: "Interactive wireframes and prototypes.",
                link: "/services/ui-ux",
              },
              {
                title: "Website Design",
                description: "Modern responsive UI design.",
                link: "/services/ui-ux",
                badge: "Popular",
              },
              {
                title: "Design Systems",
                description: "Consistent components and styles on every page.",
                link: "/services/ui-ux",
              },
            ],
          },
          {
            title: "Create and grow",
            items: [
              {
                title: "Brand Identity",
                description: "Logo, colors and typography that fit your business.",
                link: "/services/ui-ux",
              },
              {
                title: "App UI Design",
                description: "Clean mobile and web app interfaces.",
                link: "/services/ui-ux",
              },
            ],
          },
        ],
        featured: {
          label: "Design Hub",
          title: "Design experiences users love.",
          description: "Modern interfaces that turn visitors into customers.",
          button: "Explore Design",
          link: "/services/ui-ux",
        },
      },

      {
        id: "website-development",
        title: "Website Development",
        icon: Globe,
        accent: "#2563eb",
        sections: [
          {
            items: [
              {
                title: "Business Websites",
                description: "Modern company websites.",
                link: "/services/website-development",
                badge: "Popular",
              },
              {
                title: "Landing Pages",
                description: "High-converting landing pages.",
                link: "/services/website-development",
              },
              {
                title: "Corporate Websites",
                description: "Scalable business websites.",
                link: "/services/website-development",
              },
              {
                title: "E-commerce Stores",
                description: "Online stores that are ready to sell.",
                link: "/services/website-development",
              },
            ],
          },
          {
            title: "Create and grow",
            items: [
              {
                title: "Portfolio Websites",
                description: "Showcase your work beautifully.",
                link: "/services/website-development",
              },
              {
                title: "SEO Ready Setup",
                description: "Fast, search-friendly pages from day one.",
                link: "/services/website-development",
              },
            ],
          },
        ],
        featured: {
          label: "Web Hub",
          title: "Websites built for growth.",
          description: "Professional business websites that load fast and look great.",
          button: "Explore Websites",
          link: "/services/website-development",
        },
      },

      {
        id: "web-app",
        title: "Web App Development",
        icon: Laptop,
        accent: "#059669",
        sections: [
          {
            items: [
              {
                title: "Admin Dashboards",
                description: "Analytics and management dashboards.",
                link: "/services/web-app",
              },
              {
                title: "Custom Applications",
                description: "Tailor-made business software.",
                link: "/services/web-app",
              },
              {
                title: "CRM Systems",
                description: "Customer relationship management.",
                link: "/services/web-app",
              },
              {
                title: "API Integrations",
                description: "Connect your tools and services together.",
                link: "/services/web-app",
              },
            ],
          },
          {
            title: "Create and grow",
            items: [
              {
                title: "SaaS Products",
                description: "Take your product from MVP to scale.",
                link: "/services/web-app",
                badge: "New",
              },
              {
                title: "Workflow Automation",
                description: "Automate repetitive business tasks.",
                link: "/services/web-app",
              },
            ],
          },
        ],
        featured: {
          label: "Apps Hub",
          title: "Powerful custom web apps.",
          description: "Software built around the way your business works.",
          button: "Explore Apps",
          link: "/services/web-app",
        },
      },

      {
        id: "hosting",
        title: "Hosting & Deployment",
        icon: Rocket,
        accent: "#ea580c",
        sections: [
          {
            items: [
              {
                title: "Domain Setup",
                description: "Configure and connect your domain.",
                link: "/services/hosting",
              },
              {
                title: "Cloud Deployment",
                description: "Deploy projects to reliable cloud platforms.",
                link: "/services/hosting",
              },
              {
                title: "SSL Security",
                description: "Secure your website with SSL protection.",
                link: "/services/hosting",
              },
              {
                title: "Email Setup",
                description: "Professional email on your own domain.",
                link: "/services/hosting",
              },
            ],
          },
          {
            title: "Keep it running",
            items: [
              {
                title: "Backups",
                description: "Automatic backups and easy restore.",
                link: "/services/hosting",
              },
              {
                title: "CDN & Speed",
                description: "Global delivery for faster pages.",
                link: "/services/hosting",
              },
            ],
          },
        ],
        featured: {
          label: "Launch Hub",
          title: "Launch securely, worldwide.",
          description: "Reliable hosting and deployment for your websites and apps.",
          button: "Launch Project",
          link: "/services/hosting",
        },
      },

      {
        id: "maintenance",
        title: "Maintenance & Support",
        icon: Wrench,
        accent: "#4f46e5",
        sections: [
          {
            items: [
              {
                title: "Website Maintenance",
                description: "Continuous maintenance and updates.",
                link: "/services/maintenance",
              },
              {
                title: "Bug Fixes",
                description: "Quick and reliable issue resolution.",
                link: "/services/maintenance",
              },
              {
                title: "Performance",
                description: "Improve website speed and uptime.",
                link: "/services/maintenance",
              },
              {
                title: "Security Updates",
                description: "Patches and monitoring to stay protected.",
                link: "/services/maintenance",
              },
            ],
          },
          {
            title: "Keep it running",
            items: [
              {
                title: "Content Updates",
                description: "Quick edits whenever you need them.",
                link: "/services/maintenance",
              },
              {
                title: "Monthly Support Plans",
                description: "Priority support with predictable pricing.",
                link: "/services/maintenance",
                badge: "Popular",
              },
            ],
          },
        ],
        featured: {
          label: "Support Hub",
          title: "Always updated. Always running.",
          description: "Keep your website secure, fast and worry-free.",
          button: "Get Support",
          link: "/services/maintenance",
        },
      },
    ],
  },

  /* ---------------------------------------------------
     SOLUTIONS
  --------------------------------------------------- */
  solutions: {
    title: "Solutions",
    listLabel: "Our solutions",
    allLabel: "Explore all solutions",
    allLink: "/solutions",
    categories: [
      {
        id: "client-solutions",
        title: "Client Solutions",
        icon: Users,
        accent: "#2563eb",
        sections: [
          {
            items: [
              {
                title: "Startups",
                description: "Launch fast with an MVP that can scale.",
                link: "/solutions/startups",
                badge: "Popular",
              },
              {
                title: "Small Business",
                description: "Affordable websites that bring in customers.",
                link: "/solutions/small-business",
              },
              {
                title: "Enterprise",
                description: "Secure, scalable digital platforms.",
                link: "/solutions/enterprise",
              },
              {
                title: "Agencies",
                description: "White-label development for your clients.",
                link: "/solutions/agencies",
              },
              {
                title: "Custom Solutions",
                description: "Tailored builds for unique requirements.",
                link: "/solutions/custom",
              },
            ],
          },
        ],
        featured: {
          label: "Client Hub",
          title: "Solutions for every stage.",
          description: "From the first idea to full scale, we build with you.",
          button: "Explore Solutions",
          link: "/solutions",
        },
      },

      {
        id: "website-solutions",
        title: "Website Solutions",
        icon: Globe,
        accent: "#0891b2",
        sections: [
          {
            items: [
              {
                title: "Business Websites",
                description: "Professional websites for your company.",
                link: "/services/business-website",
              },
              {
                title: "E-commerce Stores",
                description: "Sell products online with a fast, secure store.",
                link: "/services/ecommerce",
                badge: "Popular",
              },
              {
                title: "Landing Pages",
                description: "Single pages designed to convert.",
                link: "/services/landing-page",
              },
              {
                title: "Web Applications",
                description: "Custom apps and dashboards for your team.",
                link: "/services/web-app",
              },
              {
                title: "Portfolio Websites",
                description: "Show your work with a standout website.",
                link: "/services/portfolio",
              },
            ],
          },
        ],
        featured: {
          label: "Website Hub",
          title: "The right website for the job.",
          description: "Pick a solution that fits your business model.",
          button: "Explore Websites",
          link: "/solutions",
        },
      },

      {
        id: "business-goals",
        title: "Business Goals",
        icon: Target,
        accent: "#7c3aed",
        sections: [
          {
            items: [
              {
                title: "Launch Your Business",
                description: "Get online quickly with everything you need.",
                link: "/goal/launch",
              },
              {
                title: "Grow Your Brand",
                description: "Build trust and visibility with a strong web presence.",
                link: "/goal/grow",
              },
              {
                title: "Generate More Leads",
                description: "Turn visitors into enquiries and customers.",
                link: "/goal/leads",
                badge: "Popular",
              },
              {
                title: "Sell Online",
                description: "Start selling products and services anywhere.",
                link: "/goal/sell",
              },
              {
                title: "Automate Operations",
                description: "Save time with custom workflows and tools.",
                link: "/goal/automate",
                badge: "New",
              },
            ],
          },
        ],
        featured: {
          label: "Goals Hub",
          title: "Start with your goal.",
          description: "Tell us what you want to achieve and we will plan the rest.",
          button: "Get Started",
          link: "/contact",
        },
      },
    ],
  },
};

/* =====================================================
   LEGACY EXPORTS (kept so other pages that still import
   `services` / `solutions` do not break)
===================================================== */

export const services = [
  {
    id: "ui-ux",
    title: "UI/UX Design",
    icon: Palette,
    card: {
      badge: "Design",
      title: "UI/UX Design",
      description: "Design experiences users love with modern interfaces.",
      button: "Explore Design",
    },
    capabilities: [
      {
        icon: Search,
        title: "User Research",
        description: "Understand your users before building products.",
        path: "ui-ux",
      },
      {
        icon: PenTool,
        title: "Wireframing",
        description: "Interactive wireframes and prototypes.",
        path: "ui-ux",
      },
      {
        icon: Palette,
        title: "Website Design",
        description: "Modern responsive UI design.",
        path: "ui-ux",
      },
    ],
  },
  {
    id: "website-development",
    title: "Website Development",
    icon: Globe,
    card: {
      badge: "Development",
      title: "Website Development",
      description: "Professional business websites built for growth.",
      button: "Explore Websites",
    },
    capabilities: [
      {
        icon: Building2,
        title: "Business Websites",
        description: "Modern company websites.",
        path: "website-development",
      },
      {
        icon: FileText,
        title: "Landing Pages",
        description: "High-converting landing pages.",
        path: "website-development",
      },
      {
        icon: Store,
        title: "Corporate Websites",
        description: "Scalable business websites.",
        path: "website-development",
      },
    ],
  },
  {
    id: "web-app",
    title: "Web App Development",
    icon: Laptop,
    card: {
      badge: "Applications",
      title: "Web Applications",
      description: "Powerful custom web applications for your business.",
      button: "Explore Apps",
    },
    capabilities: [
      {
        icon: LayoutDashboard,
        title: "Admin Dashboards",
        description: "Analytics and management dashboards.",
        path: "web-app",
      },
      {
        icon: Users,
        title: "Custom Applications",
        description: "Tailor-made business software.",
        path: "web-app",
      },
      {
        icon: Database,
        title: "CRM Systems",
        description: "Customer relationship management.",
        path: "web-app",
      },
    ],
  },
  {
    id: "hosting",
    title: "Hosting & Deployment",
    icon: Rocket,
    card: {
      badge: "Infrastructure",
      title: "Hosting & Deployment",
      description: "Launch websites securely and reliably worldwide.",
      button: "Launch Project",
    },
    capabilities: [
      {
        icon: Globe,
        title: "Domain Setup",
        description: "Configure and connect your domain.",
        path: "hosting",
      },
      {
        icon: Cloud,
        title: "Cloud Deployment",
        description: "Deploy projects to reliable cloud platforms.",
        path: "hosting",
      },
      {
        icon: ShieldCheck,
        title: "SSL Security",
        description: "Secure your website with SSL protection.",
        path: "hosting",
      },
    ],
  },
  {
    id: "maintenance",
    title: "Maintenance & Support",
    icon: Wrench,
    card: {
      badge: "Support",
      title: "Maintenance & Support",
      description: "Keep your website secure, updated and running smoothly.",
      button: "Get Support",
    },
    capabilities: [
      {
        icon: Wrench,
        title: "Website Maintenance",
        description: "Continuous website maintenance and updates.",
        path: "maintenance",
      },
      {
        icon: Bug,
        title: "Bug Fixes",
        description: "Quick and reliable issue resolution.",
        path: "maintenance",
      },
      {
        icon: ShieldCheck,
        title: "Performance",
        description: "Improve website speed and uptime.",
        path: "maintenance",
      },
    ],
  },
];

export const solutions = {
  clientSolutions: [
    { icon: Rocket, title: "Startups", link: "/solutions/startups" },
    { icon: Store, title: "Small Business", link: "/solutions/small-business" },
    { icon: Landmark, title: "Enterprise", link: "/solutions/enterprise" },
    { icon: Briefcase, title: "Agencies", link: "/solutions/agencies" },
    { icon: Settings, title: "Custom Solutions", link: "/solutions/custom" },
  ],

  websiteSolutions: [
    { icon: Globe, title: "Business Websites", link: "/services/business-website" },
    { icon: ShoppingCart, title: "E-commerce Stores", link: "/services/ecommerce" },
    { icon: FileText, title: "Landing Pages", link: "/services/landing-page" },
    { icon: Laptop, title: "Web Applications", link: "/services/web-app" },
    { icon: User, title: "Portfolio Websites", link: "/services/portfolio" },
  ],

  businessGoals: [
    { icon: Rocket, title: "Launch Your Business", link: "/goal/launch" },
    { icon: TrendingUp, title: "Grow Your Brand", link: "/goal/grow" },
    { icon: Target, title: "Generate More Leads", link: "/goal/leads" },
    { icon: ShoppingBag, title: "Sell Online", link: "/goal/sell" },
    { icon: Workflow, title: "Automate Operations", link: "/goal/automate" },
  ],

  featured: {
    badge: "Popular",
    label: "Featured Solution",
    title: "Digital Solutions",
    description: "Modern digital solutions for ambitious businesses.",
    link: "/solutions",
    button: "Explore Solutions",
  },
};