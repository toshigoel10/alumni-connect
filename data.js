/* ============================================================
   ALUMNI CONNECT — DEMO DATA
   Everything in this file is placeholder content. In Phase 4 we
   will replace every read of SAMPLE_DATA with a real `fetch()`
   call to the Spring Boot backend — keeping data separate from
   script.js makes that swap a one-file change instead of a
   search-and-replace across the whole app.
   ============================================================ */

const SAMPLE_DATA = {
  alumni: [
    { name: "Ritika Sharma", grad: "2018", role: "Senior Product Manager", company: "Google", location: "Bengaluru", tags: ["Product", "AI"], initials: "RS" },
    { name: "Arjun Mehta", grad: "2015", role: "Founder & CEO", company: "Nimbus Health", location: "Mumbai", tags: ["Startups", "Healthcare"], initials: "AM" },
    { name: "Sara Iqbal", grad: "2020", role: "Data Scientist", company: "Amazon", location: "Hyderabad", tags: ["Data", "AI"], initials: "SI" },
    { name: "Karan Verma", grad: "2012", role: "VP Engineering", company: "Flipkart", location: "Bengaluru", tags: ["Engineering", "Leadership"], initials: "KV" },
    { name: "Priya Nair", grad: "2019", role: "UX Design Lead", company: "Swiggy", location: "Pune", tags: ["Design"], initials: "PN" },
    { name: "Devansh Rao", grad: "2016", role: "Investment Analyst", company: "Sequoia India", location: "Delhi", tags: ["Finance", "Startups"], initials: "DR" },
    { name: "Neha Kapoor", grad: "2021", role: "Software Engineer", company: "Microsoft", location: "Hyderabad", tags: ["Engineering"], initials: "NK" },
    { name: "Rohan Das", grad: "2014", role: "Marketing Director", company: "Zomato", location: "Gurgaon", tags: ["Marketing"], initials: "RD" },
  ],
  events: [
    { title: "Annual Alumni Meet 2026", date: "Aug 14, 2026", time: "6:00 PM", mode: "In-person · Campus Auditorium", tag: "Networking", attendees: 214 },
    { title: "AI in Industry — Panel Discussion", date: "Jul 22, 2026", time: "5:00 PM", mode: "Online · Zoom", tag: "Webinar", attendees: 132 },
    { title: "Startup Pitch Night", date: "Aug 02, 2026", time: "4:30 PM", mode: "In-person · Innovation Hub", tag: "Startups", attendees: 98 },
    { title: "Resume & Interview Bootcamp", date: "Jul 18, 2026", time: "11:00 AM", mode: "Online · Google Meet", tag: "Career", attendees: 176 },
    { title: "Women in Tech Mixer", date: "Aug 09, 2026", time: "6:30 PM", mode: "In-person · Rooftop Lounge", tag: "Community", attendees: 87 },
    { title: "Homecoming Weekend", date: "Sep 05, 2026", time: "All day", mode: "In-person · Main Campus", tag: "Networking", attendees: 340 },
  ],
  jobs: [
    { title: "Product Manager", company: "Google", location: "Bengaluru", type: "Full-time", posted: "2 days ago", referrer: "Ritika Sharma" },
    { title: "Frontend Engineer", company: "Flipkart", location: "Bengaluru", type: "Full-time", posted: "1 day ago", referrer: "Karan Verma" },
    { title: "Data Science Intern", company: "Amazon", location: "Hyderabad", type: "Internship", posted: "3 days ago", referrer: "Sara Iqbal" },
    { title: "UX Designer", company: "Swiggy", location: "Pune", type: "Full-time", posted: "5 days ago", referrer: "Priya Nair" },
    { title: "Growth Marketing Associate", company: "Zomato", location: "Gurgaon", type: "Full-time", posted: "6 days ago", referrer: "Rohan Das" },
    { title: "Software Engineer Intern", company: "Microsoft", location: "Hyderabad", type: "Internship", posted: "1 week ago", referrer: "Neha Kapoor" },
  ],
  mentors: [
    { name: "Ritika Sharma", role: "Senior PM, Google", expertise: "Product Strategy, AI", match: 96, initials: "RS" },
    { name: "Arjun Mehta", role: "Founder, Nimbus Health", expertise: "Startups, Fundraising", match: 91, initials: "AM" },
    { name: "Karan Verma", role: "VP Engineering, Flipkart", expertise: "Engineering Leadership", match: 88, initials: "KV" },
    { name: "Devansh Rao", role: "Analyst, Sequoia India", expertise: "Venture Capital, Finance", match: 84, initials: "DR" },
  ],
  announcements: [
    { title: "Applications open for Winter Mentorship Cohort", date: "Jul 1, 2026" },
    { title: "New job board partnership with 40+ startups", date: "Jun 26, 2026" },
    { title: "Alumni Directory now supports advanced AI search", date: "Jun 18, 2026" },
  ],
};

/* ---------- CHATBOT KNOWLEDGE (used until Gemini API is wired in Phase 5) ---------- */
const BOT_RESPONSES = [
  {
    keys: ["mentor", "mentorship"],
    reply: "I can help with that! Based on your profile, I'd recommend connecting with mentors in Product and AI — Ritika Sharma (96% match) and Karan Verma (88% match) are great starting points. Want me to open your Mentorship page?",
  },
  {
    keys: ["job", "internship", "career"],
    reply: "There are 6 new openings this week, including a Product Manager role at Google and a Data Science Internship at Amazon. Shall I take you to the Jobs board?",
  },
  {
    keys: ["event", "meet", "webinar"],
    reply: "The next big one is the Annual Alumni Meet on Aug 14, 2026. There's also an online AI-in-Industry panel on Jul 22. Want me to add one to your calendar?",
  },
  {
    keys: ["profile", "update"],
    reply: "You can update your profile photo, work history, and interests from the Profile page — a complete profile gets 3x more mentor matches.",
  },
  {
    keys: ["director", "alumni", "find", "search"],
    reply: "You can search the Alumni Directory by company, batch year, or skill. Try filtering by 'AI' or 'Startups' to find people in that space.",
  },
  {
    keys: ["hello", "hi", "hey"],
    reply: "Hey there! I'm your AI assistant. Ask me about mentors, jobs, events, or your profile — I'm here to help you get the most out of the network.",
  },
];

function getBotReply(message) {
  const lower = message.toLowerCase();
  const match = BOT_RESPONSES.find((r) => r.keys.some((k) => lower.includes(k)));
  return match
    ? match.reply
    : "Thanks for sharing that! I can help you find mentors, jobs, events, or answer questions about your profile — what would you like to explore?";
}
