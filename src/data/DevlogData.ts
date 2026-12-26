export interface DevlogEntry {
  id: string;
  title: string;
  date: string;
  game?: string;
  tags: string[];
  summary: string;
  coverUrl?: string;
  accentColor?: string;
  htmlContent: string;
}

/*
Template for adding a new devlog entry (put the newest entry at the top):

{
  id: "devlog-2",
  title: "Short Title About What You Built or Learned",
  date: "January 2027",
  game: "Project Name", // optional
  tags: ["Game Design", "Playtesting"],
  summary: "One or two concise sentences summarizing the post for the feed.",
  coverUrl: "img/projects/your-image.png", // optional thumbnail inside public/
  accentColor: "#383838", // optional modal header color
  htmlContent: `
    <div class="paragraph">
      Write your devlog story here. You can add images, lists, or links just like in GameProjectsData.ts.
    </div>
    <div class="paragraph center">
      <img src="img/projects/your-image.png" alt="Description" width="70%" />
    </div>
    <div class="paragraph">
      <strong>Key takeaway:</strong>
      <ul>
        <li>Point one</li>
        <li>Point two</li>
      </ul>
    </div>
  `
},
*/

const devlogEntries: DevlogEntry[] = [
  {
    id: "devlog-2026-recap",
    title: "My 2026 in Game Dev: Jams, Awards, and Why I'm Not Stopping",
    date: "December 2026",
    tags: ["2026 Recap", "Game Jam", "Achievements"],
    summary:
      "Looking back at everything I achieved in 2026—from Global Game Jam and IGNITE Game Jam awards to shipping my first Google Play app and chairing a 300+ participant game jam.",
    coverUrl: "img/projects/tribermaskcover.png",
    accentColor: "#383838",
    htmlContent: `
    <div class="paragraph">
      If I look back at the start of 2026, I honestly didn't expect this year to turn out the way it did. Between university, running Gamitech Club, and jumping from one game jam deadline to the next, there were plenty of exhausting nights—but looking at what I actually shipped and built with amazing teammates, I'm genuinely proud of how far things have come.
    </div>
    <div class="paragraph center">
      <img src="img/projects/tribermaskcover.png" alt="Tribemask" width="30%" />
      <img src="img/projects/keepthepressurecover.png" alt="Keep The Pressure" width="30%" />
      <img src="img/projects/weightyfruitycover.png" alt="Weighty Fruity" width="30%" />
    </div>
    <div class="paragraph">
      Here are the highlights from 2026 that meant the most to me:
      <ul>
        <li><strong>Tribemask — Best Art Game at Global Game Jam 2026 (Jan 2026):</strong> Built in 48 hours at the Lyto office in Kebon Jeruk. Designing three custom fictional languages for letter-by-letter translation and collaborating on the spot with Kak Dhanti and Kak Aidha is still one of my favorite jam memories.</li>
        <li><strong>Keep The Pressure — BGDJam 2026:</strong> Under the theme "Under Pressure," we didn't take home an award this time, and that's completely okay. Trying out semi-realistic Figma assets and balancing floaty zero-gravity chaos made it one of the most polished entries our team has ever shipped.</li>
        <li><strong>AR 3D: Mengenal Metamorphosis — Google Play Release (Oct 2026):</strong> Working as the Unity Programmer in a 3-person team, I finally shipped my first Android AR educational app to the <a href="https://play.google.com/store/apps/details?id=com.ptikarmetamorphosis" target="_blank">Google Play Store</a> and earned a Google Play Academy Store Listing Certificate.</li>
        <li><strong>Weighty Fruity — 2nd Place Best Audio Category at IGNITE Game Jam 2026:</strong> Inspired by my 6-month internship teaching coding to elementary school students, I designed 15 cozy weight-conversion puzzle levels under the "STEM Education" theme in just 48 hours alongside a 6-person team (Team "Abis PKMP lanjut Gamejam").</li>
        <li><strong>Gamitech Game Jam (Dec 2026):</strong> Stepping into the organizer seat as chairman for UNJ Gamitech Club's game jam—bringing together 300+ participants and 80+ competing teams—pushed my leadership and coordination skills further than any class ever could.</li>
      </ul>
    </div>
    <div class="paragraph">
      The biggest thing 2026 taught me is that every jam makes me sharper—even the ones where we don't win a prize. Shipping a finished game under pressure, watching players react to puzzles I designed, and building alongside passionate teammates is genuinely addicting in the best way possible.
    </div>
    <div class="paragraph">
      I'm not slowing down anytime soon. In 2027, I want to keep competing in more game jams, push my game and puzzle design skills much further, and keep shipping projects I'm proud to put my name on. You can try all of my playable games on the Game Projects tab or on <a href="https://abazuzy.itch.io" target="_blank">itch.io</a>!
    </div>
    `,
  },
];

export default devlogEntries;
