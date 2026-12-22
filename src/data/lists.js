//GROUP: ABOUT ME
// ABOUT ME TABS
export const OPTIONS_LIST = [
  {
    title: 'Development',
    text: 'I’m a final-year <span class="highlight">Digital Design & Development</span> student at <span class="highlight">Howest</span>, majoring in Development with a minor in UX.<br><br>I’ve been writing code for <span class="highlight">about seven years</span>, the last four mostly for the web.<br><br><span class="highlight">I pick things up fast</span> from the docs, and in this modern age and day I use AI in a <span class="highlight">responsible way</span>. I believe basic knowledge will always be needed before you let AI take over completely.',
  },
  {
    title: 'Characteristics',
    text: 'I am a <span class="highlight">hard worker</span>, and try to always be <span class="highlight">ahead of my schedule</span><br><br><span class="highlight">I don’t wait to be asked</span>; if something needs doing, I start on it.<br><br>I like <span class="highlight">working in a team</span>, I keep people in the loop, and I’m always looking for the next thing to get better at.',
  },
  {
    title: 'Interests',
    text: 'Outside of code, you’ll usually find me on a <span class="highlight">basketball court</span>, or playing just about any other sport.<br><br>I’ve been <span class="highlight">gaming</span> for as long as I can remember.<br>Honestly, I’ve always been a <span class="highlight">bit of a nerd</span>, and I will always be fine with that.',
  },
]

// PROJECT URLS USED IN SKILL TEXTS
const HEAT_CHECK = 'https://keanuplysier3.github.io/heatCheck/'
const PLATE_MATE = 'https://github.com/KeanuPlysier3/PlateMate'
const MUNCHES = 'https://keanuplysier3.github.io/MunchesRatings/'
const CC4 = 'https://github.com/KeanuPlysier3/CC4'
const CC4_PART_2 = 'https://github.com/KeanuPlysier3/CC4-part2'
const BOEKTOPIA = 'https://github.com/KeanuPlysier3/boekTopiaTeam16'
const PLAN_A = 'https://keanupl.be/planA/'
const PLAN_A_REPO = 'https://github.com/KeanuPlysier3/planA'
const PP_BLOG = 'https://keanuplysier3.github.io/PPblog/'
const BT_BLOG = 'https://keanuplysier3.github.io/BTblog/'
const HEAD_2_HEAD = 'https://github.com/KeanuPlysier3/head2head'
const OLD_PORTFOLIO = 'https://github.com/KeanuPlysier3/Portfolio/tree/old-portfolio-master'

// INLINE PROJECT LINK
function projectLink(href, label) {
  return `<a class="text-link" href="${href}" target="_blank" rel="noopener">${label}</a>`
}

// HIGHLIGHTED WORDS
function mark(text) {
  return `<span class="highlight">${text}</span>`
}

//GROUP: SKILLS
// SKILL GROUPS, EACH A LIST OF SKILLS WITH OPTIONAL PROJECT LINK
export const SKILL_LIST = [
  {
    title: '//Languages',
    skills: [
      {
        title: 'JavaScript',
        text: `JavaScript is ${mark('the language I use most')}. Almost every project on my GitHub runs on it, from small Express servers to full three.js games.<br><br>In ${projectLink(HEAT_CHECK, 'Heat Check')} I wrote the game loop, the physics hookup and the webcam controls in ${mark('plain JavaScript')}.<br><br>For newer projects like ${projectLink(PLATE_MATE, 'PlateMate')} and ${projectLink(MUNCHES, 'MunchesRatings')} I switch to ${mark('TypeScript')} for the extra safety.`,
        link: HEAT_CHECK,
      },
      {
        title: 'Java',
        text: `Java is the language I studied for ${mark('two full years')} of Computer Science in secondary school.<br><br>It taught me the basics: ${mark('object-oriented programming')}, variable types, loops and more.<br><br>That foundation made the switch to JavaScript at Devine ${mark('a piece of cake')}.`,
        link: '',
      },
      {
        title: 'PHP',
        text: `PHP was one of my first languages: I had ${mark('two years of it in secondary school')}, combined with SQL.<br><br>After that I worked with it for another year, this time through an ORM like ${mark('Eloquent')} instead of writing every query by hand.<br><br>More recently I used it for the ${mark('online leaderboard')} of ${projectLink(HEAT_CHECK, 'Heat Check')}, where a PHP file checks each score and returns the top 10 as JSON.`,
        link: HEAT_CHECK,
      },
      {
        title: 'C++ (Arduino)',
        text: `My introduction to programming came through ${mark('Arduino projects')}, where I learned the basics of C++.<br><br>I have several years of experience with it, on boards like the ${mark('ESP32')} and the Arduino Uno.<br><br>For ${projectLink(CC4_PART_2, 'CC4 part 2')} I built a reaction speed tester with an ESP32, connected to the browser through the ${mark('Web Serial API')}.`,
        link: CC4_PART_2,
      },
      {
        title: 'HTML & CSS',
        text: `Every web project starts here. I write ${mark('semantic HTML and plain CSS')}, without a CSS framework.<br><br>Everything I style works on ${mark('both phone and desktop')}, like my project blogs ${projectLink(PP_BLOG, 'PPblog')} and ${projectLink(BT_BLOG, 'BTblog')}.<br><br>This portfolio follows the same idea: ${mark('BEM class names')}, relative units and as much as possible in pure CSS.`,
        link: PP_BLOG,
      },
      {
        title: 'SQL',
        text: `I learned SQL together with PHP in secondary school: ${mark('two years')} of writing queries against my own databases.<br><br>In ${projectLink(PLAN_A, 'Plan A')} I protected every query against ${mark('SQL injection')} with prepared statements, so user input never ends up inside the query itself.<br><br>More recently I wrote the SQL behind the ${projectLink(HEAT_CHECK, 'Heat Check')} leaderboard: a table that stores every score and a query that returns the ${mark('best 10 per mode')}.`,
        link: HEAT_CHECK,
      },
    ],
  },
  {
    title: '//Frontend',
    skills: [
      {
        title: 'Vue 3',
        text: `I learned ${mark('Vue 3')} for ${projectLink(BOEKTOPIA, 'Boektopia')}, a game installation for a book fair.<br><br>I built the iPad app in the booths, which follows the game live over Socket.io and turns an ${mark('arm wave into a spell')}.<br><br>I also built the visitors’ website, with a ${mark('digital queue')} and the books they saved.`,
        link: BOEKTOPIA,
      },
      {
        title: 'React',
        text: `My ${projectLink(OLD_PORTFOLIO, 'previous portfolio')} and ${projectLink(PLAN_A_REPO, 'Plan A')} were built with React. I chose it for its ${mark('state management')}, its component structure and features like hooks and clientLoaders.<br><br>This portfolio is built with Vue, because I prefer the ${mark('simplicity of Vue')} and its Composition API. It takes most of what React offers and makes it simpler.`,
        link: OLD_PORTFOLIO,
      },
      {
        title: 'React Spectrum & React Aria',
        text: `I used Adobe’s ${mark('React Spectrum S2')} and ${mark('React Aria Components')} in my ${projectLink(OLD_PORTFOLIO, 'previous portfolio')}, after the Capita Selecta course.<br><br>React Aria provides the behaviour, ${mark('keyboard navigation and ARIA roles')} without any styling, and I styled the components through their data attributes and CSS.`,
        link: OLD_PORTFOLIO,
      },
      {
        title: 'React Native',
        text: `${projectLink(PLATE_MATE, 'PlateMate')} is a ${mark('React Native')} app built with Expo, for planning meals around a personal weight goal.<br><br>It reads the calories you burn from ${mark('Apple Health')}, compares them with your planned meals on a calendar, and shows the last 7 days in a chart.<br><br>It uses expo-router for navigation and ${mark('Zustand')} for state.`,
        link: PLATE_MATE,
      },
      {
        title: 'Astro',
        text: `Astro is my ${mark('go-to for content sites')}. I built several with it, including my two project blogs, ${projectLink(PP_BLOG, 'PPblog')} and ${projectLink(BT_BLOG, 'BTblog')}.<br><br>Posts are Markdown files in a ${mark('typed content collection')}, and team members can ${mark('publish straight from the browser')}.<br><br>${projectLink(MUNCHES, 'MunchesRatings')}, a player-rating site for my friends, is also built with Astro. It was a small project where I directed AI on how to build the site.`,
        link: MUNCHES,
      },
    ],
  },
  {
    title: '//3D & motion',
    skills: [
      {
        title: 'three.js (WebGPU)',
        text: `${projectLink(HEAT_CHECK, 'Heat Check')} is a ${mark('low-poly street basketball shootout')} built with three.js and its ${mark('WebGPURenderer')}.<br><br>You shoot with your ${mark('own arms')} in front of the webcam, and Rapier handles the ball physics.<br><br>I also used three.js for the game environment in ${projectLink(BOEKTOPIA, 'Boektopia')}, where it shows the scene in ${mark('2D layers')}.`,
        link: HEAT_CHECK,
      },
      {
        title: 'Babylon.js',
        text: `My next project is a Babylon.js ${mark('1v1 movement shooter')} for my development course.<br><br>Stay tuned.`,
        link: '',
      },
      {
        title: 'TensorFlow.js',
        text: `In ${projectLink(HEAT_CHECK, 'Heat Check')}, TensorFlow.js runs the ${mark('MoveNet pose model')} on the WebGPU backend.<br><br>It tracks your shoulders, elbows and wrists, measures the elbow angles, and ${mark('turns raising your arm into a shot')}.`,
        link: HEAT_CHECK,
      },
      {
        title: 'Blender (learning)',
        text: `I’m currently ${mark('learning Blender')}, so I can make my own models for my 3D web projects.`,
        link: '',
      },
      {
        title: 'GSAP',
        text: `I use GSAP for ${mark('scroll and intro animations')}.<br><br>My ${projectLink(OLD_PORTFOLIO, 'previous portfolio')} used it through @gsap/react, and in this portfolio it handles the ${mark('scroll reveals')} with ScrollTrigger and the custom cursor.`,
        link: OLD_PORTFOLIO,
      },
    ],
  },
  {
    title: '//Backend & realtime',
    skills: [
      {
        title: 'Node.js',
        text: `Most of my backends are ${mark('small Node.js servers')}.<br><br>${projectLink(BOEKTOPIA, 'Boektopia')} and ${projectLink(PLAN_A_REPO, 'Plan A')} both run on Node.js with Express, which serves the static files and handles the ${mark('real-time communication')} between devices.`,
        link: HEAD_2_HEAD,
      },
      {
        title: 'Express',
        text: `Express is the ${mark('base of my Node servers')}. It serves the front-end files and sets up the ${mark('HTTPS server')} that Socket.io runs on.<br><br>I used it in ${projectLink(BOEKTOPIA, 'Boektopia')} and ${projectLink(CC4_PART_2, 'CC4 part 2')}.`,
        link: CC4,
      },
      {
        title: 'Socket.io',
        text: `For ${projectLink(CC4, 'CC4')} I built a basketball game you control remotely from your phone, with buttons or ${mark('with your voice')} like a real coach.<br><br>Socket.io keeps the phone and the game screen ${mark('in sync')}.<br><br>In ${projectLink(BOEKTOPIA, 'Boektopia')} it lets ${mark('every device')} in the installation communicate through the server.`,
        link: CC4,
      },
      {
        title: 'Laravel (learning)',
        text: `I have worked with Eloquent, Laravel’s ORM, which lets me work with ${mark('database rows as PHP objects')}.<br><br>Now I am learning the rest of the framework: ${mark('routing, controllers and Blade templates')}.`,
        link: '',
      },
      {
        title: 'WebRTC',
        text: `I first used WebRTC in ${projectLink(CC4, 'CC4')}, my phone-controlled basketball game.<br><br>The phone connects straight to the game screen with ${mark('SimplePeer')}: buttons travel over a data channel, and your voice is ${mark('streamed live')} so you can coach the game.<br><br>In ${projectLink(HEAD_2_HEAD, 'head2head')}, my 1v1 browser shooter, two players connect the same way, and the server only ${mark('exchanges the connection info')}.`,
        link: CC4,
      },
    ],
  },
  {
    title: '//Data and hosting',
    skills: [
      {
        title: 'MySQL',
        text: `I use MySQL databases to ${mark('store and manage data')} for my web applications, for example in ${projectLink(HEAT_CHECK, 'Heat Check')}, ${projectLink(PLAN_A, 'Plan A')} and many projects that are not on GitHub.<br><br>I have worked with it through ${mark('phpMyAdmin')} since secondary school, and I am comfortable writing queries and managing databases.`,
        link: '',
      },
      {
        title: 'Firebase / Firestore',
        text: `For ${projectLink(BOEKTOPIA, 'Boektopia')}, our bachelor thesis project, I built the ${mark('entire ticketing system')} on Firebase and Firestore.<br><br>Firestore keeps the digital queue and the game state ${mark('in sync live')} across every device in the installation.`,
        link: BOEKTOPIA,
      },
      {
        title: 'GitHub Pages',
        text: `Almost all my sites are ${mark('hosted on GitHub Pages')}: ${projectLink(HEAT_CHECK, 'Heat Check')}, ${projectLink(MUNCHES, 'MunchesRatings')}, my blogs and this portfolio.<br><br>I deploy them with ${mark('GitHub Actions')} and set the base path, so each site works under its own repository URL.`,
        link: MUNCHES,
      },
      {
        title: 'Combel',
        text: `I use Combel to ${mark('host my Node.js servers')}, such as ${projectLink(PLAN_A, 'Plan A')}.<br><br>I also host a few other websites there, thanks to a ${mark('free tier for Howest students')}.`,
        link: PLAN_A,
      },
    ],
  },
]

//GROUP: NAVIGATION
export const NAV_LIST = [
  { label: 'About me', href: '#about' },
  { label: 'My work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
  // TERMINAL DISABLED FOR NOW
  // { label: 'Terminal', href: import.meta.env.BASE_URL + 'terminal' },
]

//GROUP: CONTACT
export const SOCIAL_LIST = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/keanu-plysier-298811441/' },
  { label: 'Instagram', href: 'https://www.instagram.com/kpcodes/' },
  { label: 'Behance', href: 'https://www.behance.net/keanuplysier' },
  { label: 'GitHub', href: 'https://github.com/KeanuPlysier3' },
]
export const EMAIL = 'keanu.plysier@gmail.com'
export const PHONE = '0493885622'
