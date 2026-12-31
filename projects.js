// Your projects, in the order they appear on the site.
//
// To add one, copy a block from { to }, paste it where you want it,
// and change the text. Every field except title and text is optional.
//
//   title  The project's name
//   text   One or two sentences about it
//   tools  What you built it with
//   image  A picture in the images folder. Projects with one are shown large.
//   alt    What the picture shows, for people using a screen reader
//   links  One or more: { label: "What the link says", url: "https://..." }

const projects = [
  {
    title: "College Fit Advisor",
    text: "A Windows app for college advisors. Enter a student's profile and it ranks about 1,700 four-year colleges by academic fit and culture fit, with live data from IPEDS, College Scorecard and schools' Common Data Sets.",
    tools: "Python, PySide6, APIs, GitHub Actions",
    image: "images/college-fit-advisor.webp",
    alt: "College Fit Advisor showing a student profile on the left and ranked Pennsylvania colleges on the right",
    links: [
      { label: "Download the app", url: "https://github.com/mpromisel002/CollegeIQDashboard/releases" },
      { label: "View the code", url: "https://github.com/mpromisel002/CollegeIQDashboard" }
    ]
  },
  {
    title: "TQQQ Support Level Dashboard",
    text: "A web dashboard that finds the prices where TQQQ has repeatedly stopped falling, then scores how dependable each one has been. It updates itself every weekday after the market closes.",
    tools: "Python, JavaScript, GitHub Actions",
    image: "images/tqqq.webp",
    alt: "Six months of TQQQ prices with support zones shaded in green",
    links: [
      { label: "Open the dashboard", url: "https://mpromisel002.github.io/TQQQ-Technical-Analysis-Report/" },
      { label: "View the code", url: "https://github.com/mpromisel002/TQQQ-Technical-Analysis-Report" }
    ]
  },
  {
    title: "March Madness bracket classifier",
    text: "A team entry in the Deloitte-sponsored March Madness Data Crunch Competition. The base model, built on KenPom data, reached a log loss of 0.449 on historical data. We paired it with sentiment analysis of Reddit threads to spot overrated teams, and called three upsets in the 2026 bracket.",
    tools: "Machine learning, sentiment analysis"
  },
  {
    title: "Ways and Means on-topic evaluator",
    text: "Measures how closely each speaker in a House Ways and Means Committee transcript stays on topic, with a Tableau dashboard to explore the results by year and transcript. Speakers in a given meeting tended to be all on topic or all off it.",
    tools: "Python, Java, Sentence Transformers, Tableau"
  },
  {
    title: "Mock insurance database",
    text: "A normalized (3NF/BCNF) relational database for a hypothetical insurance brokerage, designed with a team I led, then loaded with synthetic data and queried in Oracle APEX.",
    tools: "SQL, Oracle APEX"
  },
  {
    title: "Undergraduate enrollment after the 2020 recession",
    text: "My senior thesis in economics. Two 16-variable regression models on 8,282 observations showed that enrollment moved the opposite way in the COVID-19 recession from how it had in past ones.",
    tools: "Stata, regression"
  }
];
