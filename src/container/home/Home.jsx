import Blogs from "../../component/blogs/Blogs";
import HeroSection from "../../component/herosection/HeroSection";
import Projects from "../../component/projects/Projects";
import Testimonial from "../../component/testimonial/Testimonial";

const Home = () =>{
    return(
        <div>
            <HeroSection /> 
            <Blogs />
            <Projects />
            <Testimonial />
        </div>
    )
}

export default Home;