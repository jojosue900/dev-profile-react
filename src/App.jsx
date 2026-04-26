import "./App.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img src="./src/assets/Avatar.jpg" alt="Profile" className="avatar" />;
}

function Intro() {
  return (
    <div>
      <h1>John Doe</h1>
      <p>
        Full-stack web developer and teacher at Udemy. When not coding or
        preparing a course, I like to play board games, to cook (and eat), or to
        just enjoy the Portuguese sun at the beach.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="HTML+CSS" emoji="💪" color="lightblue" />
      <Skill skill="JavaScript" emoji="💪" color="lightgreen" />
      <Skill skill="Python" emoji="💪" color="lightyellow" />
      <Skill skill="React" emoji="💪" color="lightcoral" />
    </div>
  );
}

function Skill({ skill, emoji, color }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{emoji}</span>
      <span>{skill}</span>
    </div>
  );
}

export default App;
