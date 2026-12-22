import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import PixelPortrait from "../components/PixelPortrait";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0, y = 12) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: EASE },
});

const Home = () => {
  const { isDarkMode } = useTheme();
  const muted = isDarkMode ? "text-gray-400" : "text-gray-600";
  const ink = isDarkMode ? "text-white" : "text-black";
  const hairline = isDarkMode ? "border-white/15" : "border-black/15";
  const glow = isDarkMode
    ? "radial-gradient(closest-side at 55% 42%, rgba(148,163,210,0.18), transparent 72%)"
    : "radial-gradient(closest-side at 55% 42%, rgba(0,0,0,0.08), transparent 72%)";

  const links = [
    { to: "/projects", label: "Projects" },
    { to: "/blogs", label: "Writing" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <main
      className={`relative flex min-h-screen overflow-hidden grid-bg ${
        isDarkMode ? "dark-grid" : "light-grid"
      }`}
    >
      <section className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 px-6 pt-24 md:grid-cols-12 md:gap-6 md:pt-12">
        <div className="z-10 flex flex-col justify-center pb-6 md:col-span-6 md:pb-0">
          <div className="w-full">
            <motion.p
              {...fadeUp(0.08, 8)}
              className={`mb-4 font-mono text-xs uppercase tracking-[0.28em] opacity-80 md:text-[13px] ${muted}`}
            >
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              {...fadeUp(0.16, 18)}
              className="select-none whitespace-nowrap font-display italic leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(2.85rem, 6.2vw, 5.75rem)" }}
            >
              <span className={ink}>Warish</span>{" "}
              <span>
                <span
                  className="text-stroke"
                  style={{
                    "--stroke-color": isDarkMode ? "#ffffff" : "#000000",
                  }}
                >
                  Ali
                </span>
                <span className="text-accent">.</span>
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.28, 10)}
              className={`mt-5 font-mono text-[11px] uppercase tracking-[0.26em] opacity-80 ${muted}`}
            >
              AI/ML &amp; Software Engineer
            </motion.p>

            <motion.p
              {...fadeUp(0.36, 10)}
              className={`mt-3 max-w-md text-sm leading-relaxed md:text-[15px] ${muted}`}
            >
              Building practical, intelligent software.
            </motion.p>

            <motion.nav
              {...fadeUp(0.46, 10)}
              aria-label="Primary"
              className={`mt-8 grid max-w-md grid-cols-3 items-center gap-2 border-t pt-4 sm:gap-4 ${hairline}`}
            >
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`group inline-flex items-center gap-1 text-[13px] font-normal opacity-70 transition-opacity duration-300 hover:opacity-100 md:text-sm ${ink}`}
                >
                  <span className="title-underline pb-0.5">{l.label}</span>
                  <FiArrowUpRight className="h-3 w-3 shrink-0 opacity-75 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </motion.nav>
          </div>
        </div>

        <div className="relative flex items-end justify-center md:col-span-6 md:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE }}
            className="relative flex w-full items-end justify-center md:justify-end [--photo-h:48vh] md:[--photo-h:86vh]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-[18%] -bottom-[4%] -top-[8%] -z-10"
              style={{ background: glow }}
            />
            <PixelPortrait src="/warish.png" alt="Warish Ali" />
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;