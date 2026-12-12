// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";

const testimonials = [
  {
    id: 1,
    name: "Robin Ayala Doe",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
    text: "I started as a complete beginner with stiff shoulders and back pain. After three months of classes I feel stronger, calmer and finally sleep well.",
  },
  {
    id: 2,
    name: "John De marli",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    text: "The instructors are patient and explain every pose clearly. The morning flow has become the best part of my day.",
  },
  {
    id: 3,
    name: "Rowhan Smith",
    image: "https://randomuser.me/api/portraits/men/90.jpg",
    text: "The breathing and meditation sessions helped me handle stress at work. I can't imagine my week without them now.",
  },
  {
    id: 4,
    name: "Sarah Johnson",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    text: "Booking classes is so easy, and the flexible schedule means I never have to skip practice, even on busy days.",
  },
  {
    id: 5,
    name: "Michael Chen",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "I've been practicing here for over a year. My flexibility has improved more than I thought possible, and the community is wonderful.",
  },
  {
    id: 6,
    name: "Emma Wilson",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    text: "A welcoming space for every level. The teachers truly care about your progress and adjust every class to how you feel.",
  },
];

function TestimonialSection() {
  return (
    <section id="testimonial" name="testimonial"  className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold md:text-4xl mb-4">
          What our happy students say
        </h2>
        <p className="text-gray-600">
          Real stories from people who made yoga part of their lives
        </p>
      </div>

      {/* testimonial cards */}
      <div className=" relative">
        {/* swiper cards */}
        <Swiper
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          modules={[Navigation]}
          className="testimonials-swiper md:mb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="h-full md:py-12 py-4">
              <div className="text-center bg-white p-4 rounded-lg shadow-md h-full flex flex-col ">
                <div className="w-24 h-24 mx-auto mb-4">
                  <img src={testimonial.image} alt={testimonial.name} loading="lazy" className=" w-full h-full object-cover rounded-full " />
                </div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, starIndex) => (
                    <span key={starIndex} className="text-amber-400">★</span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold mb-3">{testimonial.name}</h3>
                <p className="text-gray-600">{testimonial.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* navigational button */}
        <div className="flex justify-center gap-4 md:mt-8 mt-4">
          <button
            className="swiper-button-prev-custom w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center
          hover:bg-[#FF862F] hover:text-white transition-all duration-200 cursor-pointer "
          
            aria-label="Previous testimonial"
          >
            <BsChevronLeft className="size-6" />
          </button>
          <button
            className="swiper-button-next-custom w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center
          hover:bg-[#FF862F] hover:text-white transition-all duration-200 cursor-pointer "
          
            aria-label="Next testimonial"
          >
            <BsChevronRight className="size-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
