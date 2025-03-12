import { useNavigate } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import deskSetup from "../assets/desk-setup.jpg";
import computerScreens from "../assets/computer-screens.jpg";

const Hero = () => {
  const navigate = useNavigate();

  const heroData = [
    {
      title: "Learn to solve problems with code",
      description:
        "Coding school will equip you with the right skills to solve real-life problems",
      image: { srcLink: computerScreens, altText: "Computer Screens" },
    },
    {
      title: "No rote memorization, everything is hands-on",
      description: "Join the school where every student learns by doing.",
      image: { srcLink: deskSetup, altText: "Desk Setup" },
    },
  ];

  return (
    <div className="relative max-w-[1280px] w-[90%] px-6 mx-auto">
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        pagination={{
          clickable: true,
          el: ".swiper-pagination",
          bulletClass: "swiper-pagination-bullet !bg-blue-700",
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={600}
        className="relative h-full"
      >
        {heroData.map((slide, index) => (
          <SwiperSlide key={index} className="w-full">
            <div className="flex flex-col items-center justify-between gap-8 md:gap-3 md:flex-row md:items-center">
              <div className="flex flex-col py-3 gap-y-6">
                <h1 className="!text-2xl font-semibold text-blue-700 md:text-5xl">
                  {slide.title}
                </h1>
                <p className="text-lg">{slide.description}</p>
                <div>
                  <button
                    onClick={() => navigate("/register")}
                    className="px-6 py-2 text-white bg-blue-700 border border-blue-800 rounded-sm hover:bg-blue-500"
                  >
                    Apply
                  </button>
                </div>
              </div>
              <div className="relative w-full h-48 max-w-md sm:h-80">
                <img
                  src={slide.image.srcLink || "/placeholder.svg"}
                  alt={slide.image.altText}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div className="absolute left-0 right-0 z-10 swiper-pagination bottom-2"></div>
      </Swiper>
    </div>
  );
};

export default Hero;
