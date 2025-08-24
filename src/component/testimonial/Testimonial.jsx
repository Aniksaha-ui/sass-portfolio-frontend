import React, { Fragment, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { getTestimonial } from "../../utils/functions/CommonFunction";

const Testimonial = () => {

    const [testimonials,setTestimonials] = useState()

    useEffect(() =>{
        const testimonials = getTestimonial()
        setTestimonials(testimonials);
    },[])

  return (
    <Fragment>
      <div className="w3l-testimonial-block-5 py-5 bg-light" id="testimonials">
        <div className="container py-md-5 py-4">
          {/* Section Title */}
          <div
            className="title-main text-center mx-auto mb-md-5 mb-4"
            style={{ maxWidth: 700 }}
          >
            <h5 className="small-title mb-2 text-primary">Testimonials</h5>
            <h3 className="title-style fw-bold">What People Say</h3>
          </div>

          {/* Bootstrap Carousel */}
          <div
            id="testimonialCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {testimonials.map((item, index) => (
                <div
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                  key={item.id}
                >
                  <div className="card shadow-lg border-0 rounded-3 h-100 p-4 text-center mx-auto" style={{ maxWidth: "600px" }}>
                    {/* Image */}
                    <div className="d-flex justify-content-center">
                      <img
                        src={item.image_url || "https://via.placeholder.com/100"}
                        alt={item.name}
                        className="rounded-circle mb-3"
                        style={{
                          width: "90px",
                          height: "90px",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    {/* Feedback */}
                    <p className="text-muted fst-italic mb-3">
                      "{item.feedback}"
                    </p>

                    {/* Rating */}
                    <div className="mb-3">
                      {Array.from({ length: Number(item.rating) }, (_, i) => (
                        <i key={i} className="bi bi-star-fill text-warning"></i>
                      ))}
                      {Array.from(
                        { length: 5 - Number(item.rating) },
                        (_, i) => (
                          <i key={i} className="bi bi-star text-warning"></i>
                        )
                      )}
                    </div>

                    {/* Name & Designation */}
                    <h5 className="fw-bold text-dark">{item.name}</h5>
                    <p className="text-primary mb-0">{item.designation}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
              <span className="visually-hidden">Next</span>
            </button>

            {/* Indicators */}
            <div className="carousel-indicators mt-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#testimonialCarousel"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                  aria-current={index === 0 ? "true" : "false"}
                  aria-label={`Slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Testimonial;
