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

//GROUP: SKILLS
// SKILL GROUPS, EACH A LIST OF SKILLS WITH OPTIONAL PROJECT LINK
export const SKILL_LIST = [
  {
    title: '//Languages',
    skills: [
      {
        title: 'JavaScript',
        text: 'JavaScript is <span class="highlight">the language I use most</span>. Almost every project on my GitHub runs on it, from small Express servers to full three.js games.<br><br>In Heat Check I wrote the game loop, the physics hookup and the webcam controls in <span class="highlight">plain JavaScript</span>.<br><br>For newer projects like PlateMate and MunchesRatings I switch to <span class="highlight">TypeScript</span> for the extra safety.',
        link: 'https://keanuplysier3.github.io/heatCheck/',
      },
      {
        title: 'Java',
        text: 'Java is the language I studied for <span class="highlight">two full years</span> in Computer Science in secondary school.<br><br>It taught me all the basics: <span class="highlight">object-oriented programming</span>, variable types, loops and more.<br><br>That foundation made the switch to JavaScript at Devine a <span class="highlight">piece of cake</span>.',
        link: '',
      },
      {
        title: 'PHP',
        text: 'PHP was one of my first languages: I had <span class="highlight">two years of it in secondary school</span>, combined with SQL.<br><br>After that I spent another year working with it, this time with an ORM like <span class="highlight">Eloquent</span> instead of writing every query by hand.<br><br>More recently I used it for the <span class="highlight">online leaderboard</span> of Heat Check, where a PHP file checks each score and returns the top 10 as JSON.',
        link: 'https://keanuplysier3.github.io/heatCheck/',
      },
      {
        title: 'C++ (Arduino)',
        text: 'My introduction to programming came through <span class="highlight">Arduino projects</span>, where I learned the basics of C++. <br><br>I have multiple years of experience with this, and managed to use boards like esp32 and ardunino uno to make small projects like a reaction speed tester on the web with the <span class="highlight">Web Serial API</span>.<br><br>For CC4 part 2 I built a reaction speed tester with an <span class="highlight">ESP32</span>, connected to the browser through the Web Serial API.',
        link: 'https://github.com/KeanuPlysier3/CC4-part2',
      },
      {
        title: 'HTML & CSS',
        text: 'Every web project starts here. I write <span class="highlight">semantic HTML and plain CSS</span>, without a CSS framework.<br><br>In my Astro blogs, PPblog and BTblog, all styling is plain CSS and works on phone and desktop.<br><br>This portfolio follows the same idea: <span class="highlight">BEM class names</span>, relative units and as much as possible in <span class="highlight">pure CSS</span>.',
        link: 'https://keanuplysier3.github.io/PPblog/',
      },
      {
        title: 'SQL',
        text: 'I learned SQL together with PHP in secondary school, two years of writing queries against my own databases.<br><br>In Plan A I protected every query against <span class="highlight">SQL injection</span> with <span class="highlight">prepared statements</span>, so user input is never pasted into the query itself.<br><br>More recently I wrote the SQL behind the Heat Check leaderboard: a MySQL table that stores every score and a query that returns the <span class="highlight">best 10 per mode</span>.',
        link: 'https://keanuplysier3.github.io/heatCheck/',
      },
    ],
  },
  {
    title: '//Frontend',
    skills: [
      {
        title: 'Vue 3',
        text: 'I learned <span class="highlight">Vue 3</span> for Boektopia, a game installation for a book fair.<br><br>I built the iPad app in the booths, which follows the game live over Socket.io and turns an <span class="highlight">arm wave into a spell</span>.<br><br>I also built the visitors’ website, with a <span class="highlight">digital queue</span> and the books they saved.',
        link: 'https://github.com/KeanuPlysier3/boekTopiaTeam16',
      },
      {
        title: 'React',
        text: 'My previous portfolio is a one-page React site built with <span class="highlight">React Router</span>.<br><br>It uses GSAP through <span class="highlight">@gsap/react</span> for the intro animation and is deployed to <span class="highlight">GitHub Pages</span>. I obviously did not design myself, because the project was part of the Capita Selecta course. In that course, I had to study the react spectrum library, but I did implement the design in React and CSS.',
        link: 'https://keanuplysier3.github.io/Portfolio/',
      },
      {
        title: 'React Spectrum & React Aria',
        text: "I used Adobe's <span class='highlight'>React Spectrum S2</span> and <span class='highlight'>React Aria Components</span> in my previous portfolio, after the Capita Selecta course.<br><br>React Aria gives the behaviour, keyboard navigation and ARIA roles without any styling, and I styled the components through their data attributes with my own tokens.",
        link: 'https://keanuplysier3.github.io/Portfolio/',
      },
      {
        title: 'React Native',
        text: 'PlateMate is a <span class="highlight">React Native</span> app built with Expo, for planning meals against a personal weight goal.<br><br>It reads the calories you burn from <span class="highlight">Apple Health</span>, compares them with your planned meals on a calendar, and shows the last 7 days in a chart.<br><br>It uses expo-router for navigation and <span class="highlight">Zustand</span> for state.',
        link: 'https://github.com/KeanuPlysier3/PlateMate',
      },
      {
        title: 'Astro',
        text: 'Astro is my <span class="highlight">go-to for content sites</span>. I built several with it, including my two project blogs, PPblog and BTblog.<br><br>Posts are Markdown files in a <span class="highlight">typed content collection</span>, and team members can <span class="highlight">publish straight from the browser</span>.<br><br>MunchesRatings, a player-rating site for my friends, is also an Astro site.',
        link: 'https://keanuplysier3.github.io/MunchesRatings/',
      },
    ],
  },
  {
    title: '//3D & motion',
    skills: [
      {
        title: 'three.js (WebGPU)',
        text: "Heat Check is a <span class='highlight'>low-poly street basketball shootout</span> built with three.js and its <span class='highlight'>WebGPURenderer</span>.<br><br>You shoot with your <span class='highlight'>own arms</span> in front of the webcam, and Rapier handles the ball physics.<br><br>For my Baldur's Gate-inspired 3D portfolio, The Camp, I generated all geometry and even the tavern music in the browser, with <span class='highlight'>no model files</span>.",
        link: 'https://keanuplysier3.github.io/heatCheck/',
      },
      {
        title: 'Babylon.js',
        text: 'My next project is a babylon.js <span class="highlight">1v1 movement shooter</span> for my development course.',
        link: '',
      },
      {
        title: 'TensorFlow.js',
        text: 'In Heat Check, TensorFlow.js runs the <span class="highlight">MoveNet pose model</span> on the WebGPU backend.<br><br>It tracks your shoulders, elbows and wrists, measures the elbow angles, and <span class="highlight">turns raising your arm into a shot</span>.',
        link: 'https://keanuplysier3.github.io/heatCheck/',
      },
      {
        title: 'Blender (learning)',
        text: "I'm currently <span class='highlight'>learning Blender</span>, to make my own models for my 3D web projects.",
        link: '',
      },
      {
        title: 'GSAP',
        text: 'I use GSAP for scroll and intro animations.<br><br>My previous React portfolio used it through @gsap/react, and in this portfolio it handles the <span class="highlight">scroll reveals</span> with ScrollTrigger and the custom cursor.',
        link: 'https://keanuplysier3.github.io/Portfolio/',
      },
    ],
  },
  {
    title: '//Backend & realtime',
    skills: [
      {
        title: 'Node.js',
        text: 'Most of my backends are <span class="highlight">small Node.js servers</span>.<br><br>In head2head and my CC4 projects, Node serves the static files and handles the <span class="highlight">real-time communication</span> between devices.',
        link: 'https://github.com/KeanuPlysier3/head2head',
      },
      {
        title: 'Express',
        text: 'Express is the base of my Node servers. It serves the front-end files and sets up the <span class="highlight">HTTPS server</span> that Socket.io runs on.<br><br>I used it in the boektopia project, planA, CC4 part 2 and head2head.',
        link: 'https://github.com/KeanuPlysier3/CC4',
      },
      {
        title: 'Socket.io',
        text: 'For CC4 I built a basketball game you control remotely from your phone, with buttons or <span class="highlight">with your voice</span> like a real coach.<br><br>Socket.io keeps the phone and the game screen <span class="highlight">in sync</span>.<br><br>In head2head it <span class="highlight">relays the WebRTC signals</span> so two players can connect.',
        link: 'https://github.com/KeanuPlysier3/CC4',
      },
      {
        title: 'Laravel (learning)',
        text: 'I have worked with Eloquent, Laravel’s ORM, which lets me work with <span class="highlight">database rows as PHP objects</span>.<br><br>Now I am learning the rest of the framework: <span class="highlight">routing, controllers and Blade templates</span>.',
        link: '',
      },
      {
        title: 'WebRTC',
        text: 'I first used WebRTC in CC4, my phone-controlled basketball game.<br><br>The phone connects straight to the game screen with <span class="highlight">SimplePeer</span>: buttons travel over a data channel, and your voice is <span class="highlight">streamed live</span> so you can coach the game.<br><br>In head2head, my 1v1 browser shooter, two players connect the same way, and the server only exchanges the connection info.',
        link: 'https://github.com/KeanuPlysier3/CC4',
      },
    ],
  },
  {
    title: '//Data and hosting',
    skills: [
      {
        title: 'Firebase / Firestore',
        text: 'For Boektopia, our bachelor thesis project, I built the <span class="highlight">entire ticketing system</span> on Firebase and Firestore.<br><br>Firestore keeps the digital queue and the game state in sync live across every device in the installation.',
        link: '',
      },
      {
        title: 'GitHub Pages',
        text: 'Almost all my sites are hosted on GitHub Pages: Heat Check, MunchesRatings, my blogs and my previous portfolio.<br><br>I set the base path so each site works under its own repository URL.',
        link: 'https://keanuplysier3.github.io/MunchesRatings/',
      },
      {
        title: 'GitHub Actions',
        text: 'Every push to main on my Astro sites runs a <span class="highlight">GitHub Actions workflow</span> that builds the site and publishes it to GitHub Pages.<br><br>In my blogs the workflow also bakes a <span class="highlight">hashed team password</span> in at build time, so it never ends up in the repository.',
        link: 'https://github.com/KeanuPlysier3/BTblog',
      },
      {
        title: 'GitHub REST API',
        text: 'My blogs publish posts straight from the browser: the editor builds the Markdown and commits it through the <span class="highlight">GitHub REST API</span>, which triggers a rebuild.<br><br>MunchesRatings even uses <span class="highlight">GitHub Issues as its database</span>, with every rating stored as an issue.',
        link: 'https://github.com/KeanuPlysier3/BTblog',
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
