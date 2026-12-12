import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { FaPause, FaPlay } from "react-icons/fa6";
import { GrPowerReset } from "react-icons/gr";
import { fadeIn, textVariant } from "../utils/motion";

const SMALL = 0.6;
const LARGE = 1;

const patterns = {
  box: {
    name: "Box Breathing",
    description: "Equal counts to calm the nervous system and sharpen focus.",
    phases: [
      { label: "Inhale", duration: 4, scale: LARGE },
      { label: "Hold", duration: 4, scale: LARGE },
      { label: "Exhale", duration: 4, scale: SMALL },
      { label: "Hold", duration: 4, scale: SMALL },
    ],
  },
  relax: {
    name: "4-7-8 Relax",
    description: "A long exhale that helps you unwind and fall asleep faster.",
    phases: [
      { label: "Inhale", duration: 4, scale: LARGE },
      { label: "Hold", duration: 7, scale: LARGE },
      { label: "Exhale", duration: 8, scale: SMALL },
    ],
  },
  calm: {
    name: "Calm 5-5",
    description: "Slow, even breathing to bring balance to body and mind.",
    phases: [
      { label: "Inhale", duration: 5, scale: LARGE },
      { label: "Exhale", duration: 5, scale: SMALL },
    ],
  },
};

const initialState = (patternKey) => ({
  phaseIndex: 0,
  secondsLeft: patterns[patternKey].phases[0].duration,
  cycles: 0,
});

function BreathingSection() {
  const [patternKey, setPatternKey] = useState("box");
  const [isRunning, setIsRunning] = useState(false);
  const [state, setState] = useState(() => initialState("box"));
  const controls = useAnimationControls();
  const reduceMotion = useReducedMotion();

  const phases = patterns[patternKey].phases;
  const phase = phases[state.phaseIndex];

  // Keep the latest remaining time for the animation effect without re-running it every second
  const secondsLeftRef = useRef(state.secondsLeft);
  secondsLeftRef.current = state.secondsLeft;

  // Countdown: tick every second, move to the next phase when the current one ends
  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => {
      setState((prev) => {
        if (prev.secondsLeft > 1) {
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        }
        const nextIndex = (prev.phaseIndex + 1) % phases.length;
        return {
          phaseIndex: nextIndex,
          secondsLeft: phases[nextIndex].duration,
          cycles: nextIndex === 0 ? prev.cycles + 1 : prev.cycles,
        };
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [isRunning, state, phases]);

  // Circle animation: grow on inhale, shrink on exhale, freeze when paused
  useEffect(() => {
    if (isRunning) {
      controls.start({
        scale: phase.scale,
        transition: reduceMotion
          ? { duration: 0 }
          : { duration: secondsLeftRef.current, ease: "easeInOut" },
      });
    } else {
      controls.stop();
    }
  }, [isRunning, phase, controls, reduceMotion]);

  const reset = (key = patternKey) => {
    setIsRunning(false);
    setState(initialState(key));
    controls.start({ scale: SMALL, transition: { duration: 0.5 } });
  };

  const changePattern = (key) => {
    setPatternKey(key);
    reset(key);
  };

  const hasStarted = isRunning || state.cycles > 0 || state.secondsLeft !== phases[0].duration || state.phaseIndex !== 0;

  return (
    <section id="breathe" name="breathe" className="w-full bg-orange-50/60 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={textVariant(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#FF862F] text-sm font-medium mb-2">TRY IT NOW</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Take a mindful breath</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Pick a breathing pattern, press start and follow the circle. Just one
            minute can lower stress and bring you back to the present.
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
        >
          {/* pattern picker */}
          <div className="w-full lg:w-1/2 space-y-4" role="radiogroup" aria-label="Breathing pattern">
            {Object.entries(patterns).map(([key, pattern]) => {
              const selected = key === patternKey;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => changePattern(key)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    selected
                      ? "bg-white border-[#FF862F] shadow-lg shadow-orange-100"
                      : "bg-white/60 border-orange-100 hover:border-orange-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-lg font-semibold ${selected ? "text-[#FF862F]" : "text-gray-900"}`}>
                      {pattern.name}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {pattern.phases.map((p) => p.duration).join(" - ")}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{pattern.description}</p>
                </button>
              );
            })}
          </div>

          {/* breathing circle */}
          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* outer guide ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-orange-200"></div>
              {/* animated circle */}
              <motion.div
                initial={{ scale: SMALL }}
                animate={controls}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-300 to-[#FF862F] shadow-2xl shadow-orange-300/60"
              ></motion.div>
              {/* label */}
              <div className="relative text-center text-white" aria-live="polite">
                <p className="text-2xl font-semibold tracking-wide">
                  {hasStarted ? phase.label : "Ready?"}
                </p>
                <p className="text-5xl font-bold mt-1 tabular-nums">
                  {hasStarted ? state.secondsLeft : "🧘"}
                </p>
              </div>
            </div>

            <p className="mt-8 text-gray-600">
              Completed cycles: <span className="font-semibold text-gray-900">{state.cycles}</span>
            </p>

            <div className="flex gap-4 mt-6">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="flex items-center gap-2 bg-[#FF862F] text-white px-8 py-3 rounded-full font-medium hover:bg-orange-500 transition-all hover:shadow-lg hover:shadow-orange-300 cursor-pointer"
              >
                {isRunning ? <FaPause className="size-4" /> : <FaPlay className="size-4" />}
                {isRunning ? "Pause" : hasStarted ? "Resume" : "Start"}
              </button>
              <button
                type="button"
                onClick={() => reset()}
                aria-label="Reset timer"
                className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <GrPowerReset className="size-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default BreathingSection;
