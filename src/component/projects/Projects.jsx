import { Fragment, useEffect, useState } from "react";
import { getProjects } from "../../utils/functions/CommonFunction";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const projects = getProjects();
    console.log(projects);

    setProjects(projects);
  }, []);

  return (
    <Fragment>
      <div className="w3l-blog-block-5 py-5" id="blog">
        <div className="container py-md-5 py-4">
          <div
            className="title-main text-center mx-auto mb-md-5 mb-4"
            style={{ maxWidth: 700 }}
          >
            <h5 className="small-title mb-2 text-primary">My Projects</h5>
            <h3 className="title-style fw-bold">Latest Projects</h3>
          </div>

          <div className="row justify-content-center">
            {projects.map((project, index) => (
              <div className="col-md-6 mb-4" key={index}>
                <div className="card shadow-lg border-0 rounded-3 overflow-hidden">
                  <div className="row g-0">
                    {/* Image Section */}
                    <div className="col-md-5">
                      <img
                        src={project.image}
                        className="img-fluid h-100 w-100 object-fit-cover"
                        alt="Project"
                      />
                    </div>

                    {/* Content Section */}
                    <div className="col-md-7 d-flex flex-column justify-content-center">
                      <div className="card-body text-center p-4">
                        <h5 className="card-title fw-bold text-dark">
                          {project.project_name}
                        </h5>
                        <p className="card-text text-dark mt-3">
                          {project.description.length > 20
                            ? `${project.description.substring(0, 80)}...`
                            : project.description}
                        </p>
                          <p className="card-text text-dark mt-3"><b>Developers Name</b> : {project.developers_name}</p>

                        <div className="d-flex align-items-center justify-content-center mt-4 gap-2">
                          <a
                            href={project.github_link}
                            className="btn btn-outline-dark px-4"
                          >
                            GitHub
                          </a>
                          <a
                            href={project.website_link}
                            className="btn btn-primary px-4"
                          >
                            Live Demo
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Fragment>
  );
};
export default Projects;
