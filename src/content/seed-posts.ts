/**
 * Seed draft posts for the "Notes from Grace" journal. These are the four
 * example posts named in the site copy. They are inserted into Supabase as
 * drafts with status = 'draft' so Pauline can finish and publish them from
 * the admin editor.
 */

export type SeedPost = {
  slug: string;
  title: string;
  excerpt: string;
  content_html: string;
  tags: string[];
};

export const seedPosts: SeedPost[] = [
  {
    slug: "what-i-would-tell-my-younger-self",
    title: "What I Would Tell My Younger Self",
    excerpt:
      "A letter to the little girl I was, and to every girl still stuck in shame and silence.",
    tags: ["letter", "healing", "shame"],
    content_html: `
<h2>A letter to the little girl I was</h2>
<p>Dear little one,</p>
<p>This is the letter I needed to read when shame was my second skin. I am writing it now, not to rewrite history, but to hand you back your voice.</p>
<blockquote>You were never the thing that was done to you.</blockquote>
<p>One day, you will stand in a room full of people and say the word you couldn't say for years. And the world will not end. It will begin.</p>
<p>With all the love I didn't know how to give you then —</p>
<p><em>Pauline</em></p>
`
  },
  {
    slug: "the-night-i-asked-god-why-my-son",
    title: "The Night I Asked God 'Why My Son?'",
    excerpt:
      "A raw and honest entry about the moment I almost lost faith — and what brought it back.",
    tags: ["faith", "motherhood", "kidney"],
    content_html: `
<h2>The question that almost broke me</h2>
<p>The monitors were quiet that night, but my mind was loud.</p>
<p>I asked God a question I had never dared to ask before: <em>Why my son?</em></p>
<blockquote>He needed a kidney. I needed a miracle. One of us got what we needed.</blockquote>
<p>What brought my faith back wasn't an answer. It was a small hand reaching for mine in the dark, and a voice that said, <em>It's okay, Mama.</em></p>
`
  },
  {
    slug: "when-my-voice-came-back",
    title: "When My Voice Came Back",
    excerpt:
      "The first time I stood up and said \"enough.\" And how the world changed after that.",
    tags: ["voice", "boundaries", "courage"],
    content_html: `
<h2>The first time I said enough</h2>
<p>For years I translated my pain into politeness. Then one Tuesday, in a room I expected to smile through, I said a single word.</p>
<blockquote>Enough.</blockquote>
<p>The world did not fall. People did not leave. Something in the air rearranged itself, and I have never been quiet in the same way since.</p>
<p>If you are reading this and holding your breath — let it out. Your voice is allowed to take up space.</p>
`
  },
  {
    slug: "hope-has-a-name-grace",
    title: "Hope Has a Name: Grace",
    excerpt:
      "An uplifting reflection on what grace really means when everything falls apart.",
    tags: ["hope", "grace", "faith"],
    content_html: `
<h2>What grace really means</h2>
<p>Grace is not the absence of the storm. Grace is the steadiness you find inside it.</p>
<blockquote>Grace doesn't always look gentle. Sometimes it drags you out of the fire kicking and screaming. But it still saves you.</blockquote>
<p>When everything falls apart, hope has a name. I learned it the hard way. I am still learning it. And I am leaving this note here for you.</p>
`
  }
];
