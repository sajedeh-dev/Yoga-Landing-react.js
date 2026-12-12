import { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";

function NewaLetterService() {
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
      id="newsletter"
      name="newsletter"
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="bg-orange-400 rounded-2xl overflow-hidden">
        <div className="relative md:px-16 py-16 px-6 md:py-24">
          {/* gradient bg */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-500 clip-path-slant hidden md:block"></div>
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            {/* left content */}
            <div className="text-white max-w-lg text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium mb-4">
                Subscribe to our newsletter
              </h2>
              <p className="text-orange-100 text-sm sm:text-base">
                Get weekly yoga tips, new class schedules and guided meditations
                straight to your inbox.
              </p>
            </div>

            {/* right content */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-0">
                <input
                  className="w-full bg-white sm:w-auto md:w-80 px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-l-xl sm:rounded-r-none focus:outline-none"
                  type="email"
                  aria-label="Email address"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus(null);
                  }}
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto cursor-pointer bg-neutral-900 hover:bg-neutral-800 transition-colors text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-l-none sm:rounded-r-lg flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <FaArrowRight className="size-5" />
                </button>
              </div>
              {status === "success" && (
                <p className="text-white text-sm">Thanks! You're on the list. 🧘</p>
              )}
              {status === "error" && (
                <p className="text-white text-sm">Please enter a valid email address.</p>
              )}
            </form>
          </div>
        </div>
      </div>
      {/* slanted shape */}
      <style>
        {`
          .clip-path-slant {
            clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
          }
        `}
      </style>
    </section>
  );
}

export default NewaLetterService;
