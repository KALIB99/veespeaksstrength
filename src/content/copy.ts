import { site } from "./site";

/**
 * Page copy for the public site. Kept in one place so it is easy to edit
 * without touching layout/components.
 */

export const copy = {
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "The Book", href: "/book" },
    { label: "Journal", href: "/journal" },
    { label: "Causes", href: "/causes" },
    { label: "Launch Team", href: "/launch-team" },
    { label: "28 Days", href: "/28-days" },
    { label: "Contact", href: "/contact" }
  ],

  home: {
    headlineLead: "I am more than",
    headlineEnd: "my past.",
    subhead:
      "I learned to hide my pain behind a boardroom smile. In hospital corridors, I prayed for my son’s next breath. This is the story of how God’s grace carried me through both.",
    emailNote: "Leave your email and I’ll write when the book launches.",
    story: [
      {
        title: "The girl I was",
        image: "swing",
        alt: "An empty wooden swing under a tree",
        paragraphs: [
          "I survived childhood sexual abuse. For years I carried the shame of what happened to me in silence.",
          "When I think of that little girl, I think of all the things she needed to hear. I started writing some of them down."
        ]
      },
      {
        title: "A mother’s prayer",
        image: "corridor",
        alt: "Late afternoon light across an empty hospital corridor",
        paragraphs: [
          "My son was chronically ill. He needed a kidney transplant. I spent so much time in hospital corridors that they began to feel like home.",
          "There were days when I had more questions for God than words for a prayer. Sometimes it was my son’s faith that held me up."
        ]
      },
      {
        title: "Finding my voice",
        image: "writing",
        alt: "A hand writing in a notebook by a window",
        paragraphs: [
          "As a Chartered Accountant, I knew how to walk into a boardroom and smile. Speaking about what was behind that smile took much longer.",
          "Today I stand in front of people and speak about my faith. And now, as an author, I can reach someone reading alone."
        ]
      }
    ]
  },

  about: {
    eyebrow: "Meet the Author",
    title: site.author,
    body: [
      "I am more than my past. I'm a survivor of childhood abuse, a mother who lived in hospital corridors praying for my son's next breath, and a woman who wrestled with pain behind polished boardroom smiles. I'm also a Chartered Accountant, a faith-filled speaker, and now an author.",
      "This book is my healing offering to the world. It is written for anyone who has ever felt abandoned, silenced, or shattered. It's a testimony of how grace doesn't just save you. It rebuilds you."
    ],
    pullQuote:
      "I wrote this book not to be heard, but so others could find their voice.",
    pullQuoteAttrib: "Pauline",
    cta: "Read her story"
  },

  book: {
    eyebrow: "The Book",
    title: site.bookTitle,
    tagline: `A memoir by ${site.author}`,
    intro:
      "I wrote this for anyone who has ever felt abandoned, silenced, or shattered. In these pages, I go back to the girl I was, the mother I became, and the faith that held us both.",
    sharesHeading: "In it, I share",
    shares: [
      "The silent pain of growing up after childhood sexual abuse",
      "My emotional journey raising a chronically ill child who needed a kidney transplant",
      "The struggle of being strong in a world that expected me to smile through it all",
      "And the moment grace stepped in and changed everything"
    ],
    closing:
      "This is more than a memoir. It's a mirror, a prayer, and a promise.",
    releaseHeading: "Release Date",
    releaseLabel: site.launchLabel,
    preordersLabel: "Pre-orders open soon",
    waitlistCta: "Join the Waitlist"
  },

  causes: {
    eyebrow: "Grace in Action",
    title: "For the next family in that corridor.",
    intro:
      "I know what it means to wait for a child’s treatment. I also know how hard it can be to speak about abuse. That’s why proceeds from my memoir will support families caring for sick children and survivors of gender-based violence.",
    closing: "Every page you read becomes a prayer answered for someone else."
  },

  launchTeam: {
    eyebrow: "Launch Team",
    title: "Become a Grace Ambassador",
    intro:
      "Help us spread the message of healing and faith around the world. Join our exclusive Launch Team to:",
    benefits: [
      "Get early access to chapters",
      "Receive a free devotional series",
      "Be featured on our social pages",
      "Attend the virtual book launch"
    ],
    applyCta: "Apply to Join the Launch Team"
  },

  contact: {
    eyebrow: "Let's Connect",
    title: "Let's walk this journey together.",
    intro:
      "Have a story to share? Want to partner on a cause? Just want to say hello?",
    whatsappLabel: "Message Pauline on WhatsApp"
  },

  footer: {
    tagline: "A healing offering to the world.",
    rights: "All rights reserved."
  }
} as const;

export type Copy = typeof copy;
