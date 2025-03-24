import { useState, useEffect } from "react";

const testimonialData = [
  {
    id: 1,
    name: "Eugide Rwibutso",
    role: "Software Engineer at Ishyiga Software",
    text: "The program completely transformed my career trajectory. I went from struggling with basic concepts to confidently building full-stack applications in just months.",
    avatar: "https://images.unsplash.com/photo-1573497161161-c3e73707e25c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGhlYWRzaG90fGVufDB8fDB8fHww"
  },
  {
    id: 2,
    name: "Chance Michael",
    role: "Frontend Developer at Africa eTrade",
    text: "The mentorship I received was invaluable. The instructors truly care about your success and go above and beyond to help you understand complex topics.",
    avatar: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGhlYWRzaG90fGVufDB8fDB8fHww"
  },
  {
    id: 3,
    name: "Maurice Kwizera",
    role: "Data Scientist at Awesomity Lab",
    text: "I had tried other bootcamps before, but none compared to this experience. The curriculum is constantly updated with the latest industry standards.",
    avatar: "https://images.unsplash.com/photo-1573496358961-3c82861ab8f4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhlYWRzaG90fGVufDB8fDB8fHww"
  },
  {
    id: 4,
    name: "Emmanuel Ndungutse",
    role: "Backend Developer at Qonics Inc.",
    text: "From day one, I felt supported by both the instructors and my peers. The collaborative environment helped me grow not just technically, but professionally.",
    avatar: "https://images.unsplash.com/photo-1573496799515-eebbb63814f2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGhlYWRzaG90fGVufDB8fDB8fHww"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialData.length);
        setAnimate(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index) => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentIndex(index);
      setAnimate(true);
    }, 300);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[1280px] w-[90%] px-6 mx-auto">
        <div className="flex flex-col items-center mb-12">
          <h3 className="text-xl font-semibold text-blue-700 uppercase">What Our Graduates Say</h3>
        </div>

        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="w-full p-8 transition-all duration-500 transform bg-white shadow-lg lg:w-2/3 rounded-xl">
            <div className={`flex flex-col ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} transition-all duration-500`}>
              <div className="mb-6">
                <svg className="w-8 h-8 mb-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-lg italic leading-relaxed text-gray-600">{testimonialData[currentIndex].text}</p>
              </div>
              <div className="flex items-center">
                <img 
                  src={testimonialData[currentIndex].avatar} 
                  alt={testimonialData[currentIndex].name} 
                  className="w-12 h-12 mr-4 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonialData[currentIndex].name}</h4>
                  <p className="text-blue-600">{testimonialData[currentIndex].role}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid w-full grid-cols-2 gap-4 lg:w-1/3">
            {testimonialData.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={`aspect-square rounded-lg overflow-hidden cursor-pointer transform transition hover:scale-105 ${currentIndex === index ? 'ring-4 ring-blue-500' : ''}`}
                onClick={() => handleDotClick(index)}
              >
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center mt-10">
          {testimonialData.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 mx-1 rounded-full ${currentIndex === index ? 'bg-blue-700' : 'bg-gray-300'}`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
