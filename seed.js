require('dotenv').config();
const mongoose = require('mongoose');
const Alumni = require('./models/Alumni');
const Job = require('./models/Job');

const sampleAlumni = [
  { name: "Ritika Sharma", grad: "2018", role: "Senior Product Manager", company: "Google", location: "Bengaluru", tags: ["Product", "AI"], initials: "RS" },
  { name: "Arjun Mehta", grad: "2015", role: "Founder & CEO", company: "Nimbus Health", location: "Mumbai", tags: ["Startups", "Healthcare"], initials: "AM" },
  { name: "Sara Iqbal", grad: "2020", role: "Data Scientist", company: "Amazon", location: "Hyderabad", tags: ["Data", "AI"], initials: "SI" },
  { name: "Karan Verma", grad: "2012", role: "VP Engineering", company: "Flipkart", location: "Bengaluru", tags: ["Engineering", "Leadership"], initials: "KV" },
  { name: "Priya Nair", grad: "2019", role: "UX Design Lead", company: "Swiggy", location: "Pune", tags: ["Design"], initials: "PN" },
  { name: "Devansh Rao", grad: "2016", role: "Investment Analyst", company: "Sequoia India", location: "Delhi", tags: ["Finance", "Startups"], initials: "DR" },
  { name: "Neha Kapoor", grad: "2021", role: "Software Engineer", company: "Microsoft", location: "Hyderabad", tags: ["Engineering"], initials: "NK" },
  { name: "Rohan Das", grad: "2014", role: "Marketing Director", company: "Zomato", location: "Gurgaon", tags: ["Marketing"], initials: "RD" }
];
const sampleJobs = [
  { title: "Product Manager", company: "Google", location: "Bengaluru", type: "Full-time", posted: "2 days ago", referrer: "Ritika Sharma" },
  { title: "Frontend Engineer", company: "Flipkart", location: "Bengaluru", type: "Full-time", posted: "1 day ago", referrer: "Karan Verma" },
  { title: "Data Science Intern", company: "Amazon", location: "Hyderabad", type: "Internship", posted: "3 days ago", referrer: "Sara Iqbal" },
  { title: "UX Designer", company: "Swiggy", location: "Pune", type: "Full-time", posted: "5 days ago", referrer: "Priya Nair" },
  { title: "Growth Marketing Associate", company: "Zomato", location: "Gurgaon", type: "Full-time", posted: "6 days ago", referrer: "Rohan Das" },
  { title: "Software Engineer Intern", company: "Microsoft", location: "Hyderabad", type: "Internship", posted: "1 week ago", referrer: "Neha Kapoor" }
];
mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected. Seeding data...');

  await Alumni.deleteMany({});
  await Alumni.insertMany(sampleAlumni);
  console.log('✅ Alumni seeded');

  await Job.deleteMany({});
  await Job.insertMany(sampleJobs);
  console.log('✅ Jobs seeded');

  mongoose.disconnect();
});

