// All project cards on the site come from this one file.
// To add, remove or edit a project, just change this list.

import criccastImage from "../assets/criccast.jpg";
import shopkartImage from "../assets/shopkart.jpg";

const projects = [
  {
    title: "CricCast — Cricket Where-to-Watch Website",
    tech: "Next.js | React.js | MongoDB | REST API",
    description: [
      "Tells Indian viewers where to watch each cricket match: the TV channel, the DTH channel number for each operator (Tata Play, Airtel, Dish TV, d2h, Sun Direct and DD FreeDish) and the OTT app.",
      "Match fixtures are fetched from an external cricket API and stored in MongoDB using Mongoose models for matches and series.",
      "Built a simple admin panel where broadcast details are checked and verified before a match is shown on the public website.",
      "Mobile-first and responsive design, deployed on a custom domain.",
    ],
    liveLink: "https://criccast.co.in",
    githubLink: "https://github.com/deveshchahar08/criccast",
    displayUrl: "criccast.co.in",
    coverClass: "cover-criccast",
    image: criccastImage,
  },
  {
    title: "E-Commerce Product Listing Website",
    tech: "React.js | Context API | CSS3 | REST API",
    description: [
      "Product listing website that fetches products from the Fake Store API and displays them in a responsive grid.",
      "Live search, category filtering and price sorting so users can find products quickly.",
      "Product detail view and a cart with add/remove items and automatic total calculation, managed with React Context API.",
      "Fully responsive for mobile and desktop screens.",
    ],
    liveLink: "https://shopkart-devesh.netlify.app",
    githubLink: "https://github.com/deveshchahar08/ecommerce-store",
    displayUrl: "shopkart-devesh.netlify.app",
    coverClass: "cover-ecommerce",
    image: shopkartImage,
  },
];

export default projects;
