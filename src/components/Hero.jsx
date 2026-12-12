import { useState } from "react";
import heroImage from "../assets/hero-image.png";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // "success" | "error" | null

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <section
      id="home"
      name="home"
      className="container  mx-auto flex flex-col md:flex-row justify-between items-center pt-44 px-4 sm:px-6 lg:px-8 "
    >
      {/* left col */}
      <div className="w-full md:w-1/2 space-y-8">
        {/* star badge */}
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
        >
          <div
            className="flex items-center gap-2 bg-gray-50 w-fit px-4 py-2
         rounded-full hover:bg-gray-100 transition-colors cursor-pointer group "
          >
            <span className="text-blue-600 group-hover:scale-140 transition-transform">
              ✨
            </span>
            <span className="text-sm font-medium  ">
              Just start your growth
            </span>
          </div>
        </motion.div>

        <motion.h1
          variants={textVariant(0.3)}
          initial="hidden"
          whileInView="show"
          className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight"
        >
          We nurture mind and body wellness
          <span className="text-[#FF862F] relative inline-block">
            from beginners to advanced
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-200/60"></span>
          </span>
          yogis <span className=" inline-block  animate-pulse ">🧘‍♀️</span>
        </motion.h1>
        <motion.p
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView="show"
          className=" text-gray-600 text-lg md:text-xl max-w-xl "
        >
          Guided classes, breathing practices and meditation designed to help
          you move better, stress less and feel at home in your body.
        </motion.p>
        <motion.form
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          whileInView="show"
          onSubmit={handleSubmit}
          noValidate
          className="max-w-md"
        >
          <div className="flex gap-3">
            <input
              type="email"
              aria-label="Email address"
              placeholder="Your email for a free trial class"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setStatus(null);
              }}
              className=" flex-1 px-6 py-4 border
               border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
            />
            <button
              type="submit"
              aria-label="Get a free trial class"
              className="bg-[#FF862F] text-white px-8 py-4 rounded-xl hover:bg-orange-400 cursor-pointer transition-all hover:shadow-lg hover:shadow-orange-300"
            >
              →
            </button>
          </div>
          {status === "success" && (
            <p className="mt-3 text-sm text-green-600">
              Great! We'll send your free class details soon.
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm text-red-500">
              Please enter a valid email address.
            </p>
          )}
        </motion.form>
      </div>
      {/* right col */}
      <motion.div
        variants={fadeIn("left", 0.5)}
        initial="hidden"
        whileInView="show"
        className="w-full md:w-1/2 mt-16 md:mt-0 pl-0 md:pl-12 "
      >
        <div className=" relative">
          <img
            src={heroImage}
            alt="Woman meditating in a yoga pose"
            className="rounded-lg relative z-10 hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
