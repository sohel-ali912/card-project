import Card from "./components/Card";

const App = () => {
  const users = [
    {
      id: 1,
      name: "Wade Wilson",
      avatar_url: "https://images.unsplash.com/photo-1644325799693-e9b359f828ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRlYWRwb29sfGVufDB8fDB8fHww",
      status: "available",
      hourly_rate: 55,
      job_title: "UI/UX designer",
      company: "Epic Coders",
      skills: [
        "UI",
        "UX",
        "photoshop",
        "figma",
        "sketch",
        "branding",
        "web design",
      ],
      bio: "Wade is a 32 year old UI/UX designer, with an impressive portfolio behind him.",
    },
    {
      id: 2,
      name: "Peter Parker",
      avatar_url: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BpZGVybWFufGVufDB8fDB8fHww",
      status: "busy",
      hourly_rate: 45,
      job_title: "Front-end Developer",
      company: "Daily Bugle IT",
      skills: ["React", "JavaScript", "CSS", "Next.js", "Redux"],
      bio: "Peter is a highly responsive developer known for his web-slinging speed and attention to detail.",
    },
    {
      id: 3,
      name: "Tony Stark",
      avatar_url: "https://images.unsplash.com/photo-1630763882488-73a2d2267c0d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aXJvbm1hbnxlbnwwfHwwfHx8MA%3D%3D",
      status: "available",
      hourly_rate: 500,
      job_title: "Systems Architect",
      company: "Stark Industries",
      skills: ["AI", "Hardware", "C++", "Python", "Robotics"],
      bio: "Genius, billionaire, playboy, philanthropist with 15+ years of experience in automation.",
    },
  ];
  return (
    <div className="card-box">
      {users.map(function (elem) {
        
        return <div className=""><Card status={elem.status} name={elem.name} photo={elem.avatar_url} job={elem.job_title} rate={elem.hourly_rate} company={elem.company}
        bio={elem.bio} skill={elem.skills} /></div>
        
      
        
      })}
    </div>
  );
};

export default App;
