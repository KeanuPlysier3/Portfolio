import BOEKTOPIA_IMAGE from '../assets/projectImages/boektopia.avif'
import PLAN_A_IMAGE from '../assets/projectImages/plan-a.avif'
import HEATCHECK_IMAGE from '../assets/projectImages/heatcheck.avif'
import XD3_IMAGE from '../assets/designImages/xd3.avif'
import PLAN_A_DESIGN_IMAGE from '../assets/designImages/plan-a.avif'
import VD4_IMAGE from '../assets/designImages/vd4.avif'
import VD2_IMAGE from '../assets/designImages/vd2.avif'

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

//GROUP: MORE CODE
export const MORE_CODE_LIST = [
  {
    title: 'PlateMate',
    subtitle: 'Mobile app',
    tags: ['React Native', 'Apple Health', 'Zustand'],
    year: 2026,
    link: 'https://github.com/KeanuPlysier3/PlateMate',
  },
  {
    title: 'CC4',
    subtitle: 'Real-time · ML',
    tags: ['WebRTC', 'Voice recognition', 'Socket.io'],
    year: 2026,
    link: 'https://github.com/KeanuPlysier3/CC4',
  },
  {
    title: 'Web assignment 1',
    subtitle: 'Static site',
    tags: ['Astro', 'Content collections'],
    year: 2025,
    link: 'https://github.com/KeanuPlysier3/web-assignment1',
  },
  {
    title: 'CC4 part 2',
    subtitle: 'Hardware',
    tags: ['Arduino', 'ESP32', 'Web Serial API'],
    year: 2026,
    link: 'https://github.com/KeanuPlysier3/CC4-part2',
  },
]

//GROUP: MOTION
const TEAM = [
  {
    name: 'Bella Freitas',
    role: 'Motion Designer',
    link: '',
  },
  {
    name: 'Bryan Deketelaere',
    role: 'Music and audio',
    link: 'https://bryan-dkl.github.io/portfolio/projects/',
  },
  {
    name: 'Keanu Plysier',
    role: 'Asset designer',
    link: '',
  },
  {
    name: 'Kjell Elslander',
    role: 'Asset designer',
    link: 'https://www.elslanderkjell.com',
  },
  {
    name: 'Mar Dorta',
    role: 'Asset designer',
    link: '',
  },
]

// BUILDS TEAM LIST HTML
function buildTeamText(team) {
  const lines = []
  for (const member of team) {
    const href = member.link || '#'
    const name =
      '<a class="text-link" href="' +
      href +
      '" target="_blank" rel="noopener">' +
      member.name +
      ' <svg width="0.8em" height="0.8em" viewBox="8 6 10 10" aria-hidden="true"><path fill="currentColor" d="M8.708 16L8 15.292L16.292 7H11V6h7v7h-1V7.708z"/></svg></a>'
    lines.push(name + ' — ' + member.role)
  }
  return lines.join('<br><br>')
}

export const MOTION_OPTIONS = [
  {
    title: 'Briefing',
    text: 'Kortrijk has been part of the <span class="highlight">UNESCO Creative Cities Network</span> since 2017, one of <span class="highlight">52 Design Cities</span> worldwide.<br><br>For the <span class="highlight">WONDER festival</span>, each team got one of those cities and <span class="highlight">one week</span> to turn it into a <span class="highlight">projection mapping</span> on a tower in the centre of Kortrijk.',
  },
  {
    title: 'Our result',
    text: 'We looked at the city of <span class="highlight">Detroit</span>, which is known for its <span class="highlight">car industry</span> and <span class="highlight">music</span>.<br><br>We made an animation that takes the audience through <span class="highlight">the history of both industries</span>. Each era has <span class="highlight">its own music</span>, paired with <span class="highlight">a car</span> that represents that time period.<br><br>We designed all of our assets in <span class="highlight">Figma</span>, so we could see each other&rsquo;s designs and make sure they fit together. We then animated them in <span class="highlight">After Effects</span> and exported them as <span class="highlight">a video projected on the tower</span>.',
  },
  {
    title: 'My role',
    text: 'I helped come up with the idea of representing the two industries through <span class="highlight">music and cars</span>.<br><br>I was involved in the different <span class="highlight">transition and scene ideas</span>, and I designed <span class="highlight">a large part of the assets</span> in Figma.',
  },
  {
    title: 'Team',
    team: TEAM,
    text: buildTeamText(TEAM),
  },
]

//GROUP: DESIGN AND UX
export const DESIGN_LIST = [
  {
    title: 'XD3',
    subtitle: 'UX research',
    year: 2025,
    image: XD3_IMAGE,
    alt: 'XD3, the screentime research project, shown on a laptop',
    text: 'Researched the screentime of children and the way it influences their development.',
    link: 'https://www.behance.net/gallery/240434353/A-Gardeners-Guide-EX3-Team-6-Eng',
  },
  {
    title: 'Plan A',
    subtitle: 'UX research',
    year: 2026,
    image: PLAN_A_DESIGN_IMAGE,
    alt: 'Plan A, the group-trip planner, shown on phones',
    text: 'Research made for the city of Antwerp, to see how they could attract young urban travellers to the city.',
    link: 'https://www.behance.net/gallery/251471625/Plan-A',
  },
  {
    title: 'VD4',
    subtitle: 'Visual design',
    year: 2025,
    image: VD4_IMAGE,
    alt: 'VD4, the food delivery app, shown on a phone',
    text: 'A food delivery app for a fictional company, with over the top interactions.',
    link: 'https://www.figma.com/design/elCwKjN60KkA6rljUx6C5T/KeanuPlysier-VD4?node-id=59779-94871&t=Hch19rb1C6mNgztj-1',
  },
  {
    title: 'VD2',
    subtitle: 'Visual design',
    year: 2024,
    image: VD2_IMAGE,
    alt: 'VD2, the podcast workshop planning tool, shown on a laptop',
    text: 'An interactive form, to plan a podcast workshop.',
    link: 'https://www.figma.com/proto/dqQCWEBrqJHFXd2Pc1CxGt/workshop-booking?node-id=2411-2526&starting-point-node-id=2411%3A2526&t=JkYO8sIP38HxTZQY-1',
  },
]
