import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { getExperience } from "../../utils/functions/CommonFunction";
const Experience = () => {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    const experienceList = getExperience();
    console.log(experienceList, "ex");

    setExperiences(experienceList);
  }, []);

  return (
    <section className="py-5 bg-dark text-white" id="experience">
      <div className="container">
        <div className="row align-items-start">
          {/* Left side: Profile */}
          <div className="col-md-4 text-center">
            <img
              src="https://anik.infinitycodehubltd.com/assets/images/anikabout.jpeg"
              alt="Profile"
              className="img-fluid rounded-3 shadow mb-3 mt-5"
            />
            <h4 className="fw-bold mt-3">
              <i className="fas fa-user me-2"></i>Anik Saha
            </h4>
            <p className="text-muted">
              <i className="fas fa-code me-2"></i>Software Engineer
            </p>
          </div>

          {/* Right side: Timeline */}
          <div className="col-md-8">
            <h2 className="fw-bold mb-4">
              <i className="fas fa-briefcase me-2"></i>Job Experience
            </h2>
            <div className="timeline position-relative ps-4 border-start border-3 border-primary">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="timeline-item mb-5 position-relative"
                >
                  <span
                    className="position-absolute top-0 start-0 translate-middle bg-primary rounded-circle"
                    style={{ width: "20px", height: "20px", left: "-12px" }}
                  ></span>
                  <h5 className="fw-bold text-primary mb-1">
                    <i className="fas fa-building me-2"></i>
                    {exp.role} –{" "}
                    <span className="text-white">{exp.company}</span>
                  </h5>
                  <small className="text-white d-block mb-2">
                    <i className="far fa-calendar me-2"></i>
                    &nbsp;&nbsp;{exp.start_date} - {exp.end_date}
                  </small>
                  <p>{exp.description}</p>
                  {/* Expandable Details */}
                  {exp.details && (
                    <>
                      <button
                        className="btn btn-sm btn-outline-primary mb-2"
                        onClick={() => toggleDetail(index)}
                      >
                        {activeIndex === index
                          ? "Hide Details"
                          : "Show Details"}
                      </button>
                      {activeIndex === index && (
                        <ul className="list-group list-group-flush">
                          {exp.details.map((item, i) => (
                            <li key={i} className="list-group-item small ps-3">
                              <i className="fas fa-check-circle text-success me-2"></i>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
