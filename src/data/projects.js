import BOEKTOPIA_IMAGE from '../assets/projectImages/boektopia.avif'
import PLAN_A_IMAGE from '../assets/projectImages/plan-a.avif'
import HEATCHECK_IMAGE from '../assets/projectImages/heatcheck.avif'

//GROUP: PROJECTS
export const PROJECT_LIST = [
  {
    title: 'Interactive quiz',
    subtitle: 'For Boektopia',
    image: BOEKTOPIA_IMAGE,
    tags: ['Websockets', 'Networking', 'Firestore'],
    text: 'Boektopia is our <span class="highlight">bachelor thesis project</span>: a game installation for a book fair.<br><br>I built the <span class="highlight">iPad app</span> in the booths, which follows the game live over Socket.io and turns an <span class="highlight">arm wave into a spell</span>.<br><br>I also built the <span class="highlight">full ticketing system</span> on Firebase and Firestore, with a digital queue that stays in sync on every device.',
    link: 'https://github.com/KeanuPlysier3/boekTopiaTeam16',
  },
  {
    title: 'Plan A',
    subtitle: 'For the city of Antwerp',
    image: PLAN_A_IMAGE,
    tags: ['Node.js', 'Express', 'REST APIs'],
    text: 'Plan A is a web app made for the <span class="highlight">city of Antwerp</span>, running on a <span class="highlight">Node.js and Express</span> backend.<br><br>The front end talks to it through <span class="highlight">self built REST APIs</span>.<br><br>Every database query uses <span class="highlight">prepared statements</span>, so user input never ends up in the query itself and <span class="highlight">SQL injection</span> is ruled out.',
    link: 'https://github.com/KeanuPlysier3/planA',
  },
  {
    title: 'Heat Check',
    subtitle: 'Personal project',
    image: HEATCHECK_IMAGE,
    tags: ['Three.js', 'MoveNet', 'WebGPU'],
    text: 'A <span class="highlight">low-poly street basketball shootout</span> in the browser, built with three.js and its <span class="highlight">WebGPU renderer</span>.<br><br>You shoot with your <span class="highlight">own arms</span> in front of the webcam: <span class="highlight">MoveNet</span> reads your pose, you load the ball at your chest and release by pushing one arm up. <span class="highlight">Rapier physics</span> decides if it drops.<br><br>Three modes, a ball that <span class="highlight">catches fire</span> after 3 makes in a row, and an <span class="highlight">online top 10</span> per mode.',
    link: 'https://github.com/KeanuPlysier3/heatCheck',
  },
]
