/**
 * The full 28-day pre-launch Instagram series. Each card on /28-days
 * unlocks day-by-day counting down to launch (Day 28 lands the day before
 * launch, since the Day 28 copy still says "coming soon").
 */

export type IGDay = {
  day: number;
  week: number;
  weekTitle: string;
  hook: string;
  caption: string;
  hashtags: string[];
};

export const weeks = [
  { n: 1, title: "A Whisper from the Past" },
  { n: 2, title: "Becoming Her" },
  { n: 3, title: "A Mother's Fire" },
  { n: 4, title: "Grace Unfolding" }
] as const;

export const instagramDays: IGDay[] = [
  // WEEK 1 — A Whisper from the Past
  { day: 1, week: 1, weekTitle: "A Whisper from the Past",
    hook: "What if your silence could speak?",
    caption: "There's a silence that echoes for years… until it finally finds a voice. Something's coming. Something raw, honest — and long overdue.",
    hashtags: ["GodsGrace", "HealingJourney"] },
  { day: 2, week: 1, weekTitle: "A Whisper from the Past",
    hook: "Some battles begin way too early…",
    caption: "I was just a child. But the battle started long before I could name the pain. There's more to the story…",
    hashtags: ["Survivor", "GodsGraceBook"] },
  { day: 3, week: 1, weekTitle: "A Whisper from the Past",
    hook: "Not all scars are visible.",
    caption: "You'd never know from the outside. But inside… I was fighting for my life. Sometimes we smile to survive.",
    hashtags: ["Resilience", "GodsGrace"] },
  { day: 4, week: 1, weekTitle: "A Whisper from the Past",
    hook: "Strong doesn't mean unbroken.",
    caption: "They saw strength. But I was barely holding on.",
    hashtags: ["InvisibleWounds", "BookTeaser"] },
  { day: 5, week: 1, weekTitle: "A Whisper from the Past",
    hook: "\"She's such a strong little girl.\"",
    caption: "I heard that a lot. What they didn't see was the cost of that strength.",
    hashtags: ["TruthTeller", "GodsGrace"] },
  { day: 6, week: 1, weekTitle: "A Whisper from the Past",
    hook: "Childhood wasn't supposed to end like this.",
    caption: "There was a moment my life changed forever. It wasn't fair. It wasn't right. But it happened.",
    hashtags: ["RealStories", "ComingSoon"] },
  { day: 7, week: 1, weekTitle: "A Whisper from the Past",
    hook: "The deepest betrayals wear familiar faces.",
    caption: "Not every monster hides under the bed. Some live inside your home.",
    hashtags: ["BookLaunchCountdown", "GodsGrace"] },

  // WEEK 2 — Becoming Her
  { day: 8, week: 2, weekTitle: "Becoming Her",
    hook: "I didn't choose strength.",
    caption: "Life gave me no other option. And I made it through.",
    hashtags: ["WarriorSpirit", "GodsGraceBook"] },
  { day: 9, week: 2, weekTitle: "Becoming Her",
    hook: "She was one person before the pain…",
    caption: "And someone entirely different after. I lived both lives.",
    hashtags: ["Transformation", "SurvivorStory"] },
  { day: 10, week: 2, weekTitle: "Becoming Her",
    hook: "Shame used to be my second skin.",
    caption: "But grace peeled it off — layer by layer.",
    hashtags: ["Unashamed", "GodsGrace"] },
  { day: 11, week: 2, weekTitle: "Becoming Her",
    hook: "Healing doesn't always look pretty.",
    caption: "Sometimes, you have to break before you can rebuild.",
    hashtags: ["BrokenToBeautiful", "NewBookComing"] },
  { day: 12, week: 2, weekTitle: "Becoming Her",
    hook: "I almost didn't make it.",
    caption: "They say what doesn't kill you makes you stronger. But first — it breaks you.",
    hashtags: ["SurvivorStrength", "GodsGrace"] },
  { day: 13, week: 2, weekTitle: "Becoming Her",
    hook: "Pain tried to define me.",
    caption: "But I had a different ending in mind. This story isn't what you expect.",
    hashtags: ["FaithStory", "GodsGraceBook"] },
  { day: 14, week: 2, weekTitle: "Becoming Her",
    hook: "This isn't a story of pity…",
    caption: "It's a story of power reborn.",
    hashtags: ["VictoryInVulnerability", "GodsGrace"] },

  // WEEK 3 — A Mother's Fire
  { day: 15, week: 3, weekTitle: "A Mother's Fire",
    hook: "\"Mom, am I going to die?\"",
    caption: "The day my son asked me that question… my world shattered. But I didn't.",
    hashtags: ["MothersLove", "KidneyWarriorMom"] },
  { day: 16, week: 3, weekTitle: "A Mother's Fire",
    hook: "Being a mother is sacred.",
    caption: "But being a mother to a child in pain? That's a battlefield.",
    hashtags: ["FightingForMySon", "GodsGraceBook"] },
  { day: 17, week: 3, weekTitle: "A Mother's Fire",
    hook: "He needed a kidney. I needed a miracle.",
    caption: "One of us got what we needed. Guess which one?",
    hashtags: ["MiracleChild", "ComingSoon"] },
  { day: 18, week: 3, weekTitle: "A Mother's Fire",
    hook: "Watching him suffer broke me.",
    caption: "But I refused to break in front of him.",
    hashtags: ["GodsGrace", "CourageOfAMother"] },
  { day: 19, week: 3, weekTitle: "A Mother's Fire",
    hook: "He believed — when even I didn't.",
    caption: "My son's faith challenged mine… and changed everything.",
    hashtags: ["FaithOfAChild", "BookTeaser"] },
  { day: 20, week: 3, weekTitle: "A Mother's Fire",
    hook: "The hospital became my second home.",
    caption: "But faith… faith became my first.",
    hashtags: ["GodIsFaithful", "GodsGraceBook"] },
  { day: 21, week: 3, weekTitle: "A Mother's Fire",
    hook: "When doctors gave up — God stepped in.",
    caption: "This isn't just a story. It's a testimony.",
    hashtags: ["DivineIntervention", "ComingSoon"] },

  // WEEK 4 — Grace Unfolding
  { day: 22, week: 4, weekTitle: "Grace Unfolding",
    hook: "You're looking at a woman stitched together by grace.",
    caption: "I'm not who I was. And that's the beauty of grace.",
    hashtags: ["HealedNotHardened", "GodsGrace"] },
  { day: 23, week: 4, weekTitle: "Grace Unfolding",
    hook: "Every \"why me\" had a purpose.",
    caption: "Now I know — my pain was never just for me.",
    hashtags: ["PurposeInPain", "GodsGraceBook"] },
  { day: 24, week: 4, weekTitle: "Grace Unfolding",
    hook: "Grace isn't always gentle.",
    caption: "Sometimes it drags you out of the fire kicking and screaming. But it still saves you.",
    hashtags: ["RadicalGrace", "BookLaunch"] },
  { day: 25, week: 4, weekTitle: "Grace Unfolding",
    hook: "Peace came when I stopped waiting for the pain to end.",
    caption: "Instead, I grew stronger in the storm.",
    hashtags: ["PeaceInThePain", "GodsGrace"] },
  { day: 26, week: 4, weekTitle: "Grace Unfolding",
    hook: "The version of you on the other side of pain?",
    caption: "She's powerful. And she's worth the fight.",
    hashtags: ["BecomingHer", "BookTease"] },
  { day: 27, week: 4, weekTitle: "Grace Unfolding",
    hook: "Your story could save someone.",
    caption: "That's why I wrote mine. 28 days. One incredible journey.",
    hashtags: ["ShareYourTruth", "GodsGraceBook"] },
  { day: 28, week: 4, weekTitle: "Grace Unfolding",
    hook: "This is not the end.",
    caption: "It's the beginning of something extraordinary. God's Grace — coming soon.",
    hashtags: ["BookLaunch", "FaithAndHealing", "GodsGrace"] }
];
