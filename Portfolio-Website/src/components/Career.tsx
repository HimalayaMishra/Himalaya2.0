import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Technology in ECE</h4>
                <h5>Asansol Engineering College</h5>
              </div>
              <h3>2024 – 2027</h3>
            </div>
            <p>
              Currently pursuing my B.Tech degree in Electronics and Communication Engineering with a focus on core engineering and software development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma in Mining Engineering</h4>
                <h5>Asansol Institute of Engineering & Management</h5>
              </div>
              <h3>2021 – 2023</h3>
            </div>
            <p>
              Completed diploma studies with a strong foundation in industrial engineering principles and problem-solving.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mining Engineer Trainee (PDPT)</h4>
                <h5>Eastern Coalfields Limited (ECL)</h5>
              </div>
              <h3>2024 – 2025</h3>
            </div>
            <p>
              Completed 1-year industrial training at Jhanjra Area Project. Applied analytical thinking to monitor workflows, identify inefficiencies, and support operational optimisation in a high-stakes industrial environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
