import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import HeroCard from "./HeroCard";
import studentLearning from "../../public/student-learning.svg";
import codeTyping from "../../public/typing.svg";

const Hero = () => {
	return (
		<div className="px-10">
			<Swiper
				modules={[Navigation, Pagination]}
				slidesPerView={1}
				navigation
				pagination={{ clickable: true }}
				onSwiper={(swiper) => console.log(swiper)}
				onSlideChange={() => console.log("slide change")}
			>
				<SwiperSlide>
					<HeroCard
						title="Learn to solve problems with code"
						description="Coding school will equip you with the right skills to solve real-life problems"
						image={{ srcLink: studentLearning, altText: "Student Learning" }}
					/>
				</SwiperSlide>
				<SwiperSlide>
					<HeroCard
						title="No rote memorization, everything is hands-on"
						description="Join the school where every student learns by doing."
						image={{ srcLink: codeTyping, altText: "Student Code Typing" }}
					/>
				</SwiperSlide>
			</Swiper>
		</div>
	);
};

export default Hero;
