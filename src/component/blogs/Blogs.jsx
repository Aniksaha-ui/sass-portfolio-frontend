import { useEffect, useState } from "react";
import { getBlogs } from "../../utils/functions/CommonFunction";


const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const blogs = getBlogs();
    setBlogs(blogs);
  }, []);

  return (
    <div className="w3l-blog-block-5 py-5" id="blog">
      <div className="container py-md-5 py-4">
        <div
          className="title-main text-center mx-auto mb-md-5 mb-4"
          style={{ maxWidth: 700 }}
        >
          <h5 className="small-title mb-2">News Feed</h5>
          <h3 className="title-style">Latest Blog Posts</h3>
        </div>
        <div className="row justify-content-center">
          {blogs.map((blog) => (
            <div className="col-lg-4 col-md-6">
              <div className="blog-card-single">
                <div className="grids5-info">
                  <a href="#blog">
                    <img src={blog.image} alt />
                  </a>
                  <div className="blog-info">
                    <h4>
                      <a href="#blog">{blog.title}</a>
                    </h4>
                    <p>{blog.short_description}</p>
                    <div className="d-flex align-items-center justify-content-between mt-4">
                      <a
                        className="d-flex align-items-center"
                        href="#blog"
                        title="23k followers"
                      >
                        <img
                          className="img-fluid"
                          src="https://aniksaha.infinitycodehubltd.com/image/page/1762269576049963.jpg"
                          alt="admin"
                          style={{ maxWidth: 40 }}
                        />{" "}
                        <span className="small ms-2">
                          {blog.author_name ?? "Anik Saha"}
                        </span>
                      </a>
                      <p className="date-text">
                        <i className="far fa-calendar-alt me-1" />
                        {blog.published_date ?? "19-10-2025"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
