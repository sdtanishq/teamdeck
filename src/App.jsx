import Card from './components/card/Card'

const App = () => {

  const profiles = [
    {
      id: 1,
      name: "Roshan Singh",
      email: "roshan@gmail.com",
      phone: "9876543210",
      role: "Software Engineer",
      experience: "9+ years experience",
      bio: "Passionate about building scalable web applications, optimizing performance, and mentoring engineering teams.",
      image: "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Ananya Sharma",
      email: "ananya.sharma@gmail.com",
      phone: "9812345678",
      role: "UI/UX Designer",
      experience: "5+ years experience",
      bio: "Focused on crafting intuitive visual experiences, design systems, and seamless user interaction flows.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Priya Patel",
      email: "priya.patel@gmail.com",
      phone: "9765432109",
      role: "Product Manager",
      experience: "7+ years experience",
      bio: "Bridging business goals and tech execution to deliver high-impact digital products customers love.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Rahul Verma",
      email: "rahul.verma@gmail.com",
      phone: "9654321098",
      role: "Frontend Developer",
      experience: "4+ years experience",
      bio: "Specializing in React, Tailwind CSS, and Next.js to craft fast, responsive modern web apps.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Vikram Malhotra",
      email: "vikram.m@gmail.com",
      phone: "9543210987",
      role: "Backend Architect",
      experience: "10+ years experience",
      bio: "Expert in microservices architecture, Node.js, and high-throughput SQL/NoSQL database management.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "Sneha Reddy",
      email: "sneha.reddy@gmail.com",
      phone: "9432109876",
      role: "DevOps Lead",
      experience: "6+ years experience",
      bio: "Automating cloud infrastructures, CI/CD pipelines, and Kubernetes clusters on AWS and Azure.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 7,
      name: "Arjun Das",
      email: "arjun.das@gmail.com",
      phone: "9321098765",
      role: "Data Scientist",
      experience: "4+ years experience",
      bio: "Turning complex data pipelines into actionable machine learning models and predictive analytics.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 8,
      name: "Meera Kapoor",
      email: "meera.kapoor@gmail.com",
      phone: "9210987654",
      role: "QA Automation Engineer",
      experience: "5+ years experience",
      bio: "Dedicated to continuous software reliability through robust automated testing and quality standards.",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 9,
      name: "Siddharth Joshi",
      email: "siddharth.j@gmail.com",
      phone: "9109876543",
      role: "Full Stack Developer",
      experience: "8+ years experience",
      bio: "Versatile engineer comfortable working across modern client-side frameworks and cloud backends.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 10,
      name: "Kavya Nair",
      email: "kavya.nair@gmail.com",
      phone: "9098765432",
      role: "Technical Recruiter",
      experience: "3+ years experience",
      bio: "Connecting top engineering talent with innovative companies and building strong tech cultures.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 11,
      name: "Amit Kumar",
      email: "amit.kumar@gmail.com",
      phone: "8987654321",
      role: "Cloud Security Specialist",
      experience: "7+ years experience",
      bio: "Securing enterprise cloud infrastructure, managing compliance, and mitigating cybersecurity risks.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 12,
      name: "Pooja Mehta",
      email: "pooja.mehta@gmail.com",
      phone: "8876543210",
      role: "Technical Writer",
      experience: "4+ years experience",
      bio: "Translating complex technical concepts into clear documentation, developer guides, and API specs.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {profiles.map(dets => {
          return <Card key={dets.id} name={dets.name} email={dets.email} phone={dets.phone} role={dets.role} exp={dets.experience} bio={dets.bio} image={dets.image} />
        })}
      </div>
    </>
  )
}

export default App