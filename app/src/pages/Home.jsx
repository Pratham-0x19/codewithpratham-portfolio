import React, { useContext, useEffect, useState } from "react";
import { ViewContext } from "../context/ViewContext";
import { Sun, Moon, MoveRight } from "lucide-react";
import emailjs from "@emailjs/browser";

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("idle");
    }, 2500);

    return () => clearTimeout(timer);
  }, [status]);

  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const { darkMode, setDarkMode } = useContext(ViewContext);
  const Nav_Links = ["ABOUT", "PROJECTS", "SKILLS", "CONTACT"];
  const currYear = new Date().getFullYear();
  const rawYear = 4 - (2029 - currYear) + 1;
  const isGraduated = rawYear > 4;
  const studyYear = isGraduated ? null : rawYear;
  const yearLabels = { 1: "first", 2: "second", 3: "third", 4: "fourth" };
  const yearOrdinals = { 1: "st", 2: "nd", 3: "rd", 4: "th" };
  const suff = isGraduated ? "" : yearOrdinals[rawYear];

  const STATS = [
    { id: 1, value: "3", label: "Deployed (Still Alive)" },
    {
      id: 2,
      value: isGraduated ? "B.Tech" : studyYear,
      suffix: isGraduated ? "" : suff,
      label: isGraduated ? "Grad — VIT Pune" : "Year BTech",
    },
    { id: 3, value: "12", suffix: "+", label: "Tech Stack Items" },
    { id: 4, value: "∞", suffix: "", label: "Lines Ahead" },
  ];
  const TECH_STACK = [
    {
      id: 1,
      title: "FRONTEND",
      stack: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "ShadCN"],
    },
    { id: 2, title: "BACKEND", stack: ["Node.js", "Express.js", "MongoDB"] },
    { id: 3, title: "LANGUAGES", stack: ["Java", "C++", "Python"] },
    {
      id: 4,
      title: "DEVOPS & TOOLS",
      stack: ["Git", "GitHub", "Linux", "Cloudfare Pages", "Render"],
    },
  ];

  const DOMAIN_STYLES = (darkMode) => ({
    "FULL STACK": darkMode ? "bg-white text-black" : "bg-black text-white",
    FRONTEND: darkMode
      ? "border border-white text-white"
      : "border border-black text-black",
    "WEB DEV": darkMode
      ? "border border-white text-white"
      : "border border-black text-black",
    ACADEMIC: darkMode
      ? "border border-green-400/80 text-green-300"
      : "border border-green-600/80 text-green-700",
    LEARNING: darkMode
      ? "border border-blue-400/80 text-blue-300"
      : "border border-blue-600/80 text-blue-700",
  });
  const PROJECTS = [
    {
      id: 1,
      title: "Team Griffin India — Website",
      domain: "Full Stack - Web Dev",
      desc: "Designed and developed the complete web presence for Team Griffin India, a competitive engineering team at VIT Pune. Built a responsive, performance-first site showcasing the team's achievements, members, and technical excellence.",
      stack: ["REACT", "TAILWIND CSS", "RESPONSIVE", "NODEJS", "EXPRESSJS"],
      year: 2025,
      visit: "https://teamgriffin.codewithpratham.me",
    },
    {
      id: 2,
      title: "IndRail — Railway Information Portal",
      domain: "Full Stack - Web Dev",
      desc: "A comprehensive railway information platform providing real-time train data, route maps, and schedule queries. Built with a full-stack architecture prioritising speed and usability for Indian Railways passengers.",
      stack: ["REACT", "TAILWIND CSS", "MONGODB", "SHADCN", "EXPRESSJS"],
      year: 2025,
      visit: "https://indrail.codewithpratham.me",
    },
    {
      id: 3,
      title: "Klyro — Digital Logic Simulator",
      domain: "Full Stack - Web Dev",
      desc: "Built an open-source digital logic simulator for the browser with a custom TypeScript engine. Users can wire 7400-series chips on a virtual breadboard, inspect live waveforms, simplify Boolean expressions with Karnaugh maps, and design finite-state machines and programmable logic devices.",
      stack: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "SUPABASE", "KONVA"],
      year: 2026,
      visit: "https://klyro.live",
    },
  ];

  const ACTIVITY_LOG = [
    {
      id: 10,
      time: "Dec - 2026",
      title:
        "Released Klyro v0.5.0 with programmable logic and sequential circuit labs",
      domain: "FULL STACK",
    },
    {
      id: 9,
      time: "Nov - 2026",
      title:
        "Expanded Klyro with a Karnaugh map solver and visual finite-state machine builder",
      domain: "FULL STACK",
    },
    {
      id: 8,
      time: "Nov - 2026",
      title:
        "Released Klyro v0.1.0 — a working circuit simulator with a virtual breadboard and live waveforms",
      domain: "FULL STACK",
    },
    {
      id: 7,
      time: "Oct - 2026",
      title:
        "Started building Klyro, an open-source digital logic lab for the browser",
      domain: "FULL STACK",
    },
    {
      id: 1,
      time: "April - 2026",
      title: "Planned IndRail — full-stack railway portal",
      domain: "FULL STACK",
    },
    {
      id: 2,
      time: "March - 2026",
      title: "Designed my Portfolio - codewithpratham.me",
      domain: "FRONTEND",
    },
    {
      id: 3,
      time: "March - 2026",
      title: "Developed Team Griffin India's site",
      domain: "WEB DEV",
    },
    {
      id: 4,
      time: "Sept - 2025",
      title: "Enrolled at VIT Pune, B.Tech CSE (AI)",
      domain: "ACADEMIC",
    },
    {
      id: 5,
      time: "May - 2025",
      title: "Began deep dive into Web Development and Other Tech Stack",
      domain: "LEARNING",
    },
    {
      id: 6,
      time: "Jan - 2025",
      title: "Started the basic of Computers and Tech",
      domain: "LEARNING",
    },
  ];

  const CONNECT_INFO = [
    { social: "EMAIL", link: "mangnaleprathamesh@gmail.com" },
    { social: "GITHUB", link: "https://github.com/Kernel0x19" },
    {
      social: "LINKEDIN",
      link: "https://www.linkedin.com/in/mangnale-prathamesh",
    },
  ];

  const scrollTo = (id) =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

  const dm = darkMode;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSend = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }
    if (!emailRegex.test(formData.email)) {
      setStatus("invalid_email");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          title: "Portfolio Contact",
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("failed");
    }
  };

  return (
    <div
      className={`min-h-screen ${dm ? "bg-black text-white" : "bg-white text-black"} transition-colors duration-500 unselectable-text`}
    >
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full h-16 md:h-20 flex items-center justify-between
      px-5 sm:px-8 lg:px-14 xl:px-18
      border-b ${dm ? "border-white/10 bg-black/80" : "border-black/10 bg-white/80"}
      backdrop-blur-sm transition-colors duration-500`}
      >
        <h1
          className="text-2xl md:text-3xl font-black playfair-font tracking-tight cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          MP.
        </h1>

        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {Nav_Links.map((link) => (
            <React.Fragment key={link}>
              <span
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-sm font-bold jetbrains-mono-font cursor-pointer pb-0.5"
                style={{
                  borderBottom: "1px solid transparent",
                  transition: "border-color 400ms",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderBottomColor = dm
                    ? "white"
                    : "black")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderBottomColor = "transparent")
                }
              >
                {link}
              </span>
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className={`h-9 w-9 md:h-11 md:w-11 flex items-center justify-center border-2
          ${dm ? "border-white hover:bg-white hover:text-black" : "border-black hover:bg-black hover:text-white"}
          transition-colors duration-500 cursor-pointer`}
          >
            {dm ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 ${dm ? "bg-white" : "bg-black"} transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 ${dm ? "bg-white" : "bg-black"} transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 ${dm ? "bg-white" : "bg-black"} transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
        {menuOpen && (
          <div
            className={`absolute top-16 left-0 right-0 z-50 flex flex-col gap-0
          ${dm ? "bg-black/95 border-white/10" : "bg-white/95 border-black/10"}
          border-b backdrop-blur-sm md:hidden`}
          >
            {Nav_Links.map((link) => (
              <span
                key={link}
                onClick={() => {
                  scrollTo(link.toLowerCase());
                  setMenuOpen(false);
                }}
                className={`px-6 py-4 text-sm font-bold jetbrains-mono-font cursor-pointer
              border-b ${dm ? "border-white/10 hover:bg-white/5" : "border-black/10 hover:bg-black/5"}
              transition-colors`}
              >
                {link}
              </span>
            ))}
          </div>
        )}
      </nav>
      <section
        id="home"
        className={`min-h-screen
      pt-28 sm:pt-32 md:pt-40
      pb-14 sm:pb-20 md:pb-25
      px-5 sm:px-8 md:px-16 lg:px-28 xl:px-50
      flex flex-col justify-center
      border-b-8 ${darkMode ? "border-white" : "border-black"}`}
      >
        <div className="flex items-center gap-4 mb-8 md:mb-10">
          <div
            className={`w-6 sm:w-10 h-px ${dm ? "bg-white/60" : "bg-black/60"}`}
          />
          <p className="text-xs sm:text-sm jetbrains-mono-font tracking-widest opacity-60">
            BTECH · COMPUTER ENGINEERING (AI) · VIT PUNE · 2029
          </p>
        </div>

        <div className="flex flex-col leading-none mb-8 md:mb-12 gap-1 md:gap-2">
          <h1 className="text-[2.8rem] xs:text-[3.5rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] xl:text-[9rem] font-black playfair-font tracking-tight">
            Mangnale
          </h1>
          <h1 className="text-[2.8rem] xs:text-[3.5rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] xl:text-[9rem] font-black playfair-font-italic tracking-tight">
            Prathamesh
          </h1>
        </div>

        <div className="flex items-center gap-4 mb-8 md:mb-10">
          <div
            className={`w-24 sm:w-40 md:w-55 h-px ${dm ? "bg-white/60" : "bg-black/60"}`}
          />
          <div
            className={`w-3 h-3 rotate-45 border-2 ${dm ? "border-white/60" : "border-black/60"}`}
          />
        </div>

        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl playfair-font-italic tracking-wide w-full md:w-[80%] lg:w-[70%] leading-tight mb-10 md:mb-12 opacity-90">
          Full-stack developer. Mostly functional.
          <br />
          Ship first, refactor never.
        </p>

        <div className="flex flex-col xl:flex-row gap-4 mb-12 md:mb-14">
          <button
            onClick={() => scrollTo("projects")}
            className={`px-6 md:px-8 py-3 md:py-4 text-sm jetbrains-mono-font border-2 flex items-center justify-center gap-3 transition-colors duration-400 cursor-pointer
          ${dm ? "border-white bg-white text-black hover:bg-black hover:text-white" : "border-black bg-black text-white hover:bg-white hover:text-black"}`}
          >
            VIEW PROJECTS <MoveRight size={16} />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className={`px-6 md:px-8 py-3 md:py-4 text-sm jetbrains-mono-font border-2 flex items-center justify-center gap-3 transition-colors duration-400 cursor-pointer
          ${dm ? "border-white/40 text-white hover:border-white hover:bg-white hover:text-black" : "border-black/40 text-black hover:border-black hover:bg-black hover:text-white"}`}
          >
            GET IN TOUCH
          </button>
        </div>

        <div
          className={`grid grid-cols-2 md:grid-cols-4 border-t-2 ${dm ? "border-white/50" : "border-black/50"}`}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.id}
              className={`flex flex-col gap-3 py-8 md:py-10 px-5 md:px-10
            ${i % 2 !== 1 ? `border-r-2 ${dm ? "border-white/50" : "border-black/50"}` : ""}
            ${i < 2 ? `border-b-2 md:border-b-0 ${dm ? "border-white/50" : "border-black/50"}` : ""}
            ${i === 3 ? `md:border-r-0` : `md:border-r-2 md:${dm ? "border-white/50" : "border-black/50"}`}
          `}
            >
              <div className="flex items-end gap-1">
                <span className="text-3xl sm:text-4xl md:text-5xl font-black playfair-font">
                  {stat.value}
                </span>
                <span className="text-xl sm:text-2xl font-bold playfair-font mb-1">
                  {stat.suffix}
                </span>
              </div>
              <p
                className={`text-xs tracking-[0.2em] uppercase ${dm ? "text-white/40" : "text-black/40"}`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section
        id="about"
        className={`h-auto w-full
      pb-16 sm:pb-20 md:pb-25
      pt-14 sm:pt-16 md:pt-20
      px-5 sm:px-8 md:px-16 lg:px-28 xl:px-50
      flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-0
      border-b-8 ${darkMode ? "border-white" : "border-black"}`}
      >
        <div className="flex flex-col gap-6">
          <h1 className="jetbrains-mono-font">§ 001</h1>
          <div className="flex flex-col tracking-wider">
            <h1 className="text-4xl md:text-5xl playfair-font font-black">
              About
            </h1>
            <h1 className="text-4xl md:text-5xl playfair-font-italic font-black">
              Me.
            </h1>
          </div>
        </div>

        <div className="flex flex-col w-full lg:w-[55%]">
          <div className="flex gap-2 items-center">
            <div
              className={`px-3 md:px-4 py-2 md:py-3 text-4xl md:text-6xl border-2 ${darkMode ? "border-white" : "border-black"} playfair-font font-bold shrink-0`}
            >
              I
            </div>
            <p className="source-serif-font text-base md:text-xl font-semibold leading-8 md:leading-9">
              {`'m a ${isGraduated ? "B.Tech graduate" : `${yearLabels[rawYear]}-year B.Tech Computer Engineering (AI) student`} at
              Vishwakarma Institute of Technology, Pune — driven by a deep
              fascination with building things that live on the web. I write
              code that solves real`}
            </p>
          </div>
          <p className="source-serif-font text-base md:text-xl font-semibold leading-8 md:leading-9 mb-5 md:mb-6">
            problems — occasionally introduces new ones — and I have strong
            opinions about folder structure that nobody asked for.
          </p>
          <p
            className={`source-serif-font text-base md:text-xl font-semibold leading-8 md:leading-9 ${darkMode ? "text-neutral-500" : "text-neutral-600"} mb-7 md:mb-9`}
          >
            From crafting team websites to architecting full-stack railway
            platforms, I engage with every layer of the stack — frontend
            aesthetics, backend logic, database design, and deployment
            pipelines. I believe engineering is not just about making things
            work, but making them work{" "}
            <span
              className={`${darkMode ? "text-white" : "text-black"} playfair-font-italic font-semibold`}
            >
              without the console errors.
            </span>
          </p>
          <div className="w-full h-0.5 bg-neutral-600" />
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-6 sm:gap-8">
            <div className="flex flex-col gap-1">
              <h1 className="jetbrains-mono-font text-neutral-600 text-sm">
                LOCATION
              </h1>
              <h1 className="source-serif-font font-semibold">
                Pune, Maharashtra
              </h1>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="jetbrains-mono-font text-neutral-600 text-sm">
                INSTITUTION
              </h1>
              <h1 className="source-serif-font font-semibold">
                Vishwakarma Institute of Technology
              </h1>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="jetbrains-mono-font text-neutral-600 text-sm">
                BATCH
              </h1>
              <h1 className="source-serif-font font-semibold">2025 - 2029</h1>
            </div>
          </div>
        </div>
      </section>
      <section
        id="projects"
        className={`h-auto w-full
      pb-16 sm:pb-20 md:pb-25
      pt-14 sm:pt-16 md:pt-20
      px-5 sm:px-8 md:px-16 lg:px-28 xl:px-50
      flex flex-col items-start
      border-b-8 ${darkMode ? "border-white" : "border-black"}`}
      >
        <div className="flex flex-col gap-4 w-full">
          <h1 className="jetbrains-mono-font">§ 002</h1>
          <div className="flex justify-between w-full mb-8 md:mb-10 items-end">
            <div className="flex flex-col tracking-wider">
              <h1 className="text-4xl md:text-5xl playfair-font font-black">
                Selected
              </h1>
              <h1 className="text-4xl md:text-5xl playfair-font-italic font-black">
                Projects.
              </h1>
            </div>
            <div className="flex flex-col justify-end text-right">
              <h1 className="text-sm text-neutral-500 jetbrains-mono-font">
                02 Projects
              </h1>
              <h1 className="text-sm text-neutral-500 jetbrains-mono-font">
                2025
              </h1>
            </div>
          </div>

          <div
            className={`flex flex-col divide-y border-t border-b ${darkMode ? "divide-neutral-400 border-neutral-400" : "divide-neutral-600 border-neutral-600"} cursor-pointer`}
          >
            {PROJECTS.map((project, i) => (
              <div
                key={i}
                className={`grid grid-cols-[48px_1fr] sm:grid-cols-[80px_1fr] gap-3 sm:gap-6 py-7 md:py-10 px-3 sm:px-8 items-center group
              ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"}
              transition-colors duration-500`}
              >
                <span
                  className={`text-4xl sm:text-6xl font-black playfair-font select-none ${darkMode ? "text-neutral-600" : "text-neutral-700"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex flex-col gap-3 md:gap-4">
                  <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-2">
                    <h1 className="text-xl md:text-3xl font-bold playfair-font">
                      {project.title}
                    </h1>
                    <span
                      className={`border source-serif-font ${darkMode ? "border-white group-hover:border-black" : "border-black group-hover:border-white"} text-xs px-3 py-1 tracking-widest sm:mr-3 transition-colors duration-500 self-start`}
                    >
                      {project.domain}
                    </span>
                  </div>
                  <p
                    className={`text-base md:text-lg source-serif-font font-bold leading-relaxed max-w-2xl`}
                  >
                    {project.desc}
                  </p>
                  <hr className="border-neutral-700" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex gap-2 flex-wrap">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className={`border source-serif-font ${darkMode ? "border-white group-hover:border-black" : "border-black group-hover:border-white"} text-xs px-3 py-1 tracking-widest transition-colors duration-500`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm jetbrains-mono-font text-neutral-400">
                        {project.year}
                      </span>
                      <button
                        className={`text-xs border px-3 py-1 ${darkMode ? "border-white group-hover:border-black" : "border-black group-hover:border-white"} transition-colors duration-500 tracking-widest source-serif-font cursor-pointer`}
                        onClick={() => openInNewTab(project.visit)}
                      >
                        VISIT
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="skills"
        className={`h-auto w-full
      pb-16 sm:pb-20 md:pb-25
      pt-14 sm:pt-16 md:pt-20
      px-5 sm:px-8 md:px-16 lg:px-28 xl:px-50
      flex flex-col items-start
      border-b-8 ${darkMode ? "border-black bg-white text-black" : "border-white bg-black text-white"}`}
      >
        <div className="flex flex-col gap-4 w-full">
          <h1 className="jetbrains-mono-font">§ 003</h1>
          <div className="flex justify-between w-full mb-8 md:mb-10">
            <div className="flex flex-col tracking-wider">
              <h1 className="text-5xl md:text-7xl playfair-font font-black">
                Tech
              </h1>
              <h1 className="text-5xl md:text-7xl playfair-font-italic font-black">
                Stack.
              </h1>
            </div>
          </div>
          <div
            className={`grid grid-cols-2 lg:grid-cols-4 border-t-2 ${dm ? "border-black/50" : "border-white/50"}`}
          >
            {TECH_STACK.map((stack, i) => (
              <div
                key={stack.id}
                className={`flex flex-col gap-3 py-8 md:py-10 px-5 md:px-10 ${dm ? "border-black/50" : "border-white/50"} ${i % 2 === 0 ? "border-r-2" : ""} ${i < 2 ? "border-b-2 lg:border-b-0" : ""} ${i < 3 ? "lg:border-r-2" : "lg:border-r-0"}`}
              >
                <p className="text-base md:text-lg text-neutral-600 jetbrains-mono-font font-bold">
                  {stack.title}
                </p>
                <ul className="flex flex-col gap-3 md:gap-5 list-disc px-5 md:px-6">
                  {stack.stack.map((item) => (
                    <li
                      key={item}
                      className="playfair-font font-bold text-lg md:text-xl"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="timeline"
        className={`h-auto w-full
      pb-16 sm:pb-20 md:pb-25
      pt-14 sm:pt-16 md:pt-20
      px-5 sm:px-8 md:px-16 lg:px-28 xl:px-50
      flex flex-col items-start
      border-b-8 ${darkMode ? "border-white" : "border-black"}`}
      >
        <div className="flex flex-col gap-4 w-full">
          <h1 className="jetbrains-mono-font">§ 004</h1>
          <div className="flex justify-between w-full mb-10 md:mb-16">
            <div className="flex flex-col tracking-wider">
              <h1 className="text-4xl md:text-6xl playfair-font font-black">
                Education <span className="playfair-font-italic">&</span>
              </h1>
              <h1 className="text-4xl md:text-6xl playfair-font-italic font-black">
                Timeline.
              </h1>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-8">
            <div
              className={`w-full lg:w-auto px-6 md:px-8 py-6 md:py-7 flex flex-col gap-4 border-2 ${darkMode ? "border-white" : "border-black"} shrink-0`}
            >
              <h1 className="jetbrains-mono-font text-sm font-bold text-neutral-400">
                2026 - Present
              </h1>
              <h1 className="playfair-font text-lg md:text-xl font-bold">
                B.Tech - Computer Science Engineering (AI)
              </h1>
              <h1 className="source-serif-font text-base md:text-lg font-bold text-neutral-400">
                Vishwakarma Institute of Technology, Pune
              </h1>
              <hr className="border-neutral-500" />
              <div
                className={`px-3 py-1 text-center text-sm font-bold jetbrains-mono-font ${darkMode ? "bg-white text-black" : "bg-black text-white"} w-fit`}
              >
                {isGraduated
                  ? "GRADUATED"
                  : `${yearLabels[rawYear].toUpperCase()} YEAR`}
              </div>
            </div>

            <div
              className={`w-full lg:flex-1 px-5 md:px-15 flex flex-col gap-5 border-l border-neutral-500`}
            >
              <h1 className="jetbrains-mono-font text-sm font-bold text-neutral-400 mb-2 md:mb-4">
                ACTIVITY LOG
              </h1>
              <div
                className={`flex flex-col divide-y ${darkMode ? "divide-neutral-400" : "divide-neutral-600"} cursor-pointer`}
              >
                {ACTIVITY_LOG.map((activity) => (
                  <div
                    key={activity.id}
                    className={`grid grid-cols-[90px_16px_1fr] sm:grid-cols-[120px_20px_1fr] border-t last:border-b ${darkMode ? "border-white/10" : "border-black/10"}`}
                  >
                    <div
                      className={`py-5 md:py-7 pt-6 md:pt-8 text-xs sm:text-sm jetbrains-mono-font font-bold self-start ${darkMode ? "text-white" : "text-black"}`}
                    >
                      {activity.time}
                    </div>
                    <div className="py-5 md:py-7 pt-6 md:pt-8 flex justify-center">
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-1 shrink-0 ${darkMode ? "bg-white" : "bg-black"}`}
                      />
                    </div>
                    <div className="py-5 md:py-7 pt-6 md:pt-8 pb-6 md:pb-8 pl-3 md:pl-4">
                      <p
                        className={`font-semibold text-base md:text-lg jetbrains-mono-font leading-snug mb-3 ${darkMode ? "text-white" : "text-black"}`}
                      >
                        {activity.title}
                      </p>
                      <span
                        className={`text-xs tracking-widest font-medium px-2 py-1 ${DOMAIN_STYLES(darkMode)[activity.domain]}`}
                      >
                        {activity.domain}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="contact"
        className={`h-auto w-full
      pb-16 sm:pb-20 md:pb-25
      pt-14 sm:pt-16 md:pt-20
      px-5 sm:px-8 md:px-16 lg:px-28 xl:px-50
      flex flex-col items-start
      border-b-8 ${darkMode ? "border-black bg-white text-black" : "border-white bg-black text-white"}`}
      >
        <div className="w-full flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20">
          <div className="flex flex-col gap-4 w-full lg:w-1/2">
            <h1 className="jetbrains-mono-font">§ 005</h1>
            <div className="flex justify-between w-full mb-4 md:mb-6">
              <div className="flex flex-col tracking-wider">
                <h1 className="text-6xl md:text-8xl playfair-font font-black">
                  Let's
                </h1>
                <h1 className="text-6xl md:text-8xl playfair-font-italic font-black">
                  Connect.
                </h1>
              </div>
            </div>
            <p
              className={`text-lg md:text-2xl playfair-font mb-7 md:mb-9 w-full lg:w-[75%] font-semibold ${darkMode ? "text-neutral-700" : "text-neutral-400"}`}
            >
              Got a project? A bug that's been haunting you? Or just want to
              argue about tabs vs spaces? My inbox is open. Response time: not
              guaranteed.
            </p>
            <div className="flex flex-col items-start w-full">
              {CONNECT_INFO.map((item) => (
                <div
                  key={item.social}
                  className="mb-2 flex flex-col gap-3 w-full"
                >
                  <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-8">
                    <h1 className="jetbrains-mono-font text-base md:text-lg font-bold w-24 shrink-0">
                      {item.social}
                    </h1>
                    <h1
                      className={`source-serif-font text-base md:text-lg font-bold break-all ${darkMode ? "hover:text-black text-neutral-600" : "hover:text-white text-neutral-400"} duration-500 transition-colors cursor-pointer`}
                      onClick={() =>
                        item.social === "EMAIL"
                          ? openInNewTab(
                              `https://mail.google.com/mail/?view=cm&to=${item.link}`,
                            )
                          : openInNewTab(item.link)
                      }
                    >
                      {item.link}
                    </h1>
                  </div>
                  <hr className="h-2" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10 w-full lg:w-1/2 p-0 lg:p-5">
            <div className="flex flex-col gap-6 md:gap-8 border-t border-b border-neutral-600 py-7 md:py-8 px-0 md:px-5">
              <h1
                className={`jetbrains-mono-font text-base md:text-lg font-bold ${darkMode ? "text-neutral-600" : "text-neutral-400"}`}
              >
                SEND A MESSAGE
              </h1>

              <div className="flex flex-col gap-2">
                <h1
                  className={`jetbrains-mono-font text-sm font-bold ${darkMode ? "text-neutral-600" : "text-neutral-400"}`}
                >
                  YOUR NAME
                </h1>
                <input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  type="text"
                  className={`border-2 ${darkMode ? "border-black text-black placeholder:text-neutral-700" : "border-white text-white placeholder:text-neutral-400"} py-2 px-3 playfair-font font-bold outline-none focus:outline-none w-full`}
                  placeholder="Aditya Singh"
                />
                {status === "error" && !formData.name && (
                  <p className="jetbrains-mono-font text-xs text-red-500 font-bold tracking-wider">
                    ✕ NAME IS REQUIRED
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <h1
                  className={`jetbrains-mono-font text-sm font-bold ${darkMode ? "text-neutral-600" : "text-neutral-400"}`}
                >
                  YOUR EMAIL
                </h1>
                <input
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  type="text"
                  className={`border-2 ${darkMode ? "border-black text-black placeholder:text-neutral-700" : "border-white text-white placeholder:text-neutral-400"} py-2 px-3 playfair-font font-bold outline-none focus:outline-none w-full`}
                  placeholder="aditya@example.com"
                />
                {status === "error" && !formData.email && (
                  <p className="jetbrains-mono-font text-xs text-red-500 font-bold tracking-wider">
                    ✕ EMAIL IS REQUIRED
                  </p>
                )}
                {status === "invalid_email" && formData.email && (
                  <p className="jetbrains-mono-font text-xs text-red-500 font-bold tracking-wider">
                    ✕ INVALID EMAIL ADDRESS
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <h1
                  className={`jetbrains-mono-font text-sm font-bold ${darkMode ? "text-neutral-600" : "text-neutral-400"}`}
                >
                  MESSAGE
                </h1>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className={`border-2 h-28 md:h-30 ${darkMode ? "border-black text-black placeholder:text-neutral-700" : "border-white text-white placeholder:text-neutral-400"} py-2 px-3 playfair-font font-bold outline-none focus:outline-none w-full`}
                  placeholder="Describe your idea, bug, or existential crisis..."
                />
                {status === "error" && !formData.message && (
                  <p className="jetbrains-mono-font text-xs text-red-500 font-bold tracking-wider">
                    ✕ MESSAGE IS REQUIRED
                  </p>
                )}
              </div>

              {status === "success" && (
                <div className="border-2 border-green-500 px-4 py-3">
                  <p className="jetbrains-mono-font text-xs text-green-500 font-bold tracking-wider">
                    ✓ MESSAGE SENT SUCCESSFULLY
                  </p>
                </div>
              )}
              {status === "failed" && (
                <div className="border-2 border-red-500 px-4 py-3">
                  <p className="jetbrains-mono-font text-xs text-red-500 font-bold tracking-wider">
                    ✕ SOMETHING WENT WRONG — TRY AGAIN
                  </p>
                </div>
              )}

              <button
                onClick={handleSend}
                disabled={status === "sending"}
                className={`w-full sm:w-auto px-5 py-3 md:py-4 text-sm jetbrains-mono-font border-2 flex items-center justify-center gap-3 transition-colors duration-400 cursor-pointer
              ${darkMode ? "bg-black text-white hover:bg-white hover:text-black border-black" : "bg-white text-black hover:bg-black hover:text-white border-white"}
              ${status === "sending" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {status === "sending" ? "DEPLOYING..." : "DEPLOY MESSAGE →"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="h-auto w-full py-5 px-5 sm:px-8 lg:px-14 xl:px-18 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
        <h1
          className="text-xl md:text-2xl playfair-font font-black leading-none cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Mangnale Prathamesh.
        </h1>

        <p
          className={`sm:absolute sm:left-1/2 sm:-translate-x-1/2 text-xs sm:text-sm jetbrains-mono-font tracking-widest font-bold leading-none text-center ${darkMode ? "text-neutral-500" : "text-neutral-700"} cursor-pointer`}
        >
          BTECH · COMPUTER ENGINEERING (AI) · VIT PUNE · 2029
        </p>
        <p className="text-xs sm:text-sm jetbrains-mono-font tracking-widest font-bold leading-none cursor-pointer text-center sm:text-right">
          <span onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            codewithpratham.me
          </span>{" "}
          © 2026 — All rights reserved
        </p>
      </footer>
    </div>
  );
};

export default Home;
