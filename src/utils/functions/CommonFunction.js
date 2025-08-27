export const getBlogs = () => {
  const blogs = [
    {
      title: "title 1",
      short_description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      content:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      author: "author",
      date: "15-10-2025",
      image:
        "https://www.logo.wine/a/logo/React_(web_framework)/React_(web_framework)-Logo.wine.svg",
      category: "category 1",
    },
    {
      title: "title 2",
      short_description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      content:
        "cSed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      author: "author",
      date: "15-10-2025",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3dvZi3JpmJeBRV1BGgmTuNGhr2tjRW6o-cA&s",
      category: "category 2",
    },
    {
      title: "title 1",
      short_description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      content:
        "conSed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      author: "author",
      date: "15-10-2025",
      image:
        "https://www.logo.wine/a/logo/React_(web_framework)/React_(web_framework)-Logo.wine.svg",
      category: "category 3",
    },
    {
      title: "title 1",
      short_description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt",
      content:
        "content Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, sunt inc officia deserunt 4",
      author: "author",
      date: "15-10-2025",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3dvZi3JpmJeBRV1BGgmTuNGhr2tjRW6o-cA&s",
      category: "category 4",
    },
  ];
  return blogs;
};

export const getProjects = () => {
  const blogs = [
    {
      id: 1,
      project_name: "Travel Agency",
      description:
        "desc 1 desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1desc 1",
      website_link: "https://www.project1.com",
      frontend_tech: "react",
      backend_tech: "nodejs",
      database: "mongodb",
      github_link: "https://github.com/project1",
      image:
        "https://myhfa.org/wp-content/uploads/2022/04/Make-Inventory-Control-Your-competitive-advantage_blog-image.jpg",
      no_of_developers: 2,
      developers_name: "Anik Saha, Abir Saha",
      start_date: "20-10-2021",
      end_date: "20-10-2022",
      isPublished: 0,
      published_at: null,
    },
    {
      id: 2,
      project_name: "project 2",
      description: "desc 2",
      website_link: "https://www.project2.com",
      frontend_tech: "react",
      backend_tech: "nodejs",
      database: "mongodb",
      github_link: "https://github.com/project2",
      image:
        "https://bizom.com/wp-content/uploads/2023/04/Unlocking-the-Benefits-of-Inventory-Management-Software-blog-banner-image.jpg",
      no_of_developers: 3,
      developers_name: "developer1, developer2, developer3",
      start_date: null,
      end_date: null,
      isPublished: 0,
      published_at: null,
    },
    {
      id: 3,
      project_name: "project 3",
      description: "desc 3",
      website_link: "https://www.project3.com",
      frontend_tech: "react",
      backend_tech: "nodejs",
      database: "mongodb",
      github_link: "https://github.com/project3",
      image:
        "https://bizom.com/wp-content/uploads/2023/04/Unlocking-the-Benefits-of-Inventory-Management-Software-blog-banner-image.jpg",
      no_of_developers: 4,
      developers_name: "developer1, developer2, developer3, developer4",
      start_date: null,
      end_date: null,
      isPublished: 0,
      published_at: null,
    },
    {
      id: 4,
      project_name: "project 4",
      description: "desc 4",
      website_link: "https://www.project4.com",
      frontend_tech: "react",
      backend_tech: "nodejs",
      database: "mongodb",
      github_link: "https://github.com/project4",
      image:
        "https://myhfa.org/wp-content/uploads/2022/04/Make-Inventory-Control-Your-competitive-advantage_blog-image.jpg",
      no_of_developers: 5,
      developers_name:
        "developer1, developer2, developer3, developer4, developer5",
      start_date: null,
      end_date: null,
      isPublished: 0,
      published_at: null,
    },
  ];
  return blogs;
};


export const getTestimonial = () =>{

  const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    designation: "Software Engineer",
    feedback:
      "This platform has completely transformed the way I work. The interface is clean, fast, and reliable.",
    rating: "5",
    image_url: "https://randomuser.me/api/portraits/women/44.jpg",
    status: 1,
  },
  {
    id: 2,
    name: "David Williams",
    designation: "UI/UX Designer",
    feedback:
      "I love how easy it is to collaborate with my team here. The features are very user-friendly.",
    rating: "4",
    image_url: "https://randomuser.me/api/portraits/men/32.jpg",
    status: 1,
  },
  {
    id: 3,
    name: "Emily Brown",
    designation: "Project Manager",
    feedback:
      "Managing projects has never been this smooth. I highly recommend it to any growing business.",
    rating: "5",
    image_url: "https://randomuser.me/api/portraits/women/65.jpg",
    status: 1,
  },
  {
    id: 4,
    name: "Michael Lee",
    designation: "Full Stack Developer",
    feedback:
      "Great experience! The performance and support team are outstanding. Totally worth it.",
    rating: "4",
    image_url: "https://randomuser.me/api/portraits/men/76.jpg",
    status: 1,
  },
];

return testimonials


}

export const getServices = () =>{
  const services = [
    {
      id: 1,
      title: "Web Development",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      icon: "fa fa-code",
      image_url: "https://picsum.photos/id/1015/200/300",
      price: "100-500",
      status: 1,
    },
    {
      id: 2,
      title: "Mobile App Development",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      icon: "fa fa-mobile-alt",
      image_url: "https://picsum.photos/id/1016/200/300",
      price: "500-1000",
      status: 1,
    },
    {
      id: 3,
      title: "UI/UX Design",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      icon: "fa fa-paint-brush",
      image_url: "https://picsum.photos/id/1017/200/300",
      price: "100-500",
      status: 1,
    },
    {
      id: 4,
      title: "Digital Marketing",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      icon: "fa fa-bullhorn",
      image_url: "https://picsum.photos/id/1018/200/300",
      price: "500-1000",
      status: 1,
    },
  ]

  return services
}

export const getExperience = () =>{
  const experiences = [
    {
      id: 1,
      job_title: "Full Stack Developer",
      company: "Company Name",
      location: "New York, USA",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      start_date: "2018-01-01",
      end_date: "2020-01-01",
      is_current: "0",
      image_url: "https://picsum.photos/id/1019/200/300",
      status: 1,
    },
    {
      id: 2,
      job_title: "UI/UX Designer",
      company: "Company Name",
      location: "San Francisco, USA",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      start_date: "2015-01-01",
      end_date: "2018-01-01",
      is_current: "0",
      image_url: "https://picsum.photos/id/1020/200/300",
      status: 1,
    },
    {
      id: 3,
      job_title: "Digital Marketing Manager",
      company: "Company Name",
      location: "New York, USA",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.",
      start_date: "2020-01-01",
      end_date: "Present",
      is_current: "1",
      image_url: "https://picsum.photos/id/1021/200/300",
      status: 1,
    },
  ];
  return experiences
}