import { useEffect, useState } from "react";
import { getTestimonial } from "../../utils/functions/CommonFunction";

const Testimonial = () => {

    const [testimonials,setTestimonials] = useState([]);
    useEffect(()=>{
        const testimonialList = getTestimonial();
        setTestimonials(testimonialList);
    },[])

    return (
        <section className="py-5 bg-dark text-white">
            <div className="container">
                <h2 className="text-center mb-5">What People Say</h2>
                <div className="row g-4">
                    {testimonials.map((t) => (
                        <div key={t.id} className="col-md-4">
                            <div className="card h-100 shadow-sm text-center p-3">
                                <img
                                    src={t.image_url || "https://via.placeholder.com/100"}
                                    alt={t.name}
                                    className="rounded-circle mx-auto mt-3"
                                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title fw-semibold">{t.name}</h5>
                                    <h6 className="text-muted">{t.designation}</h6>
                                    <p className="card-text fst-italic mt-3">"{t.feedback}"</p>
                                    <div className="mt-2">
                                        {[...Array(5)].map((_, i) => (
                                            <span
                                                key={i}
                                                style={{
                                                    color: i < t.rating ? "#f4c150" : "#ddd",
                                                    fontSize: "18px",
                                                }}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}


export default Testimonial