import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { myProjects } from "../constants";

const ease = [0.25, 0.46, 0.45, 0.94];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease },
  viewport: { once: true, margin: "-50px" },
});

// Video library — titles and plain-English text come from the project data.
const library = [
  { projectId: 4, video: "/assets/videos/company-brain.mp4", poster: "/assets/projects/company-brain.jpg", duration: "1:03" },
  { projectId: 6, video: "/assets/videos/service-agent.mp4", poster: "/assets/projects/service-agent-1.jpg", duration: "0:45" },
  { projectId: 7, video: "/assets/videos/parts-desk.mp4", poster: "/assets/projects/parts-desk-1.jpg", duration: "2:04" },
].map((item) => {
  const project = myProjects.find((p) => p.id === item.projectId);
  return {
    ...item,
    title: project.title.split(" — ")[0],
    plain: project.plain,
    href: project.href,
  };
});

function VideoTile({ item, onOpen, wide }) {
  const videoRef = useRef(null);

  // Hover (desktop) shows a silent preview; click opens the full video with sound.
  const preview = () => {
    const v = videoRef.current;
    if (v) v.play().catch(() => {});
  };
  const stopPreview = () => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <motion.button
      {...fadeUp(0)}
      onClick={() => onOpen(item)}
      onMouseEnter={preview}
      onMouseLeave={stopPreview}
      aria-label={`Play ${item.title} demo`}
      className={`group relative block w-full overflow-hidden bg-black cursor-pointer aspect-video ${
        wide ? "md:col-span-2 md:aspect-[21/9]" : ""
      }`}
    >
      <img
        src={item.poster}
        alt=""
        className="absolute inset-0 object-cover w-full h-full"
      />
      <video
        ref={videoRef}
        src={item.video}
        className="absolute inset-0 object-cover w-full h-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        muted
        loop
        playsInline
        preload="none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      {/* Play button */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center justify-center w-16 h-16 text-2xl text-white transition-transform duration-300 border-2 rounded-full border-white/80 bg-black/30 backdrop-blur-sm group-hover:scale-110 group-hover:bg-purple-500/60">
          ▶
        </span>
      </span>

      {/* Caption */}
      <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 text-left">
        <span>
          <span className="block text-xl font-semibold text-white">{item.title}</span>
          <span className="hidden mt-1 text-sm text-neutral-300 md:block max-w-xl">
            {item.plain}
          </span>
        </span>
        <span className="px-2 py-1 text-xs text-white rounded shrink-0 bg-black/70">
          {item.duration}
        </span>
      </span>
    </motion.button>
  );
}

function VideoLightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-0 px-3 py-1 text-3xl leading-none text-white -top-12 hover:text-purple-300 cursor-pointer"
        >
          ×
        </button>
        <video
          src={item.video}
          poster={item.poster}
          className="w-full bg-black rounded-xl aspect-video"
          controls
          autoPlay
          playsInline
        />
        <p className="mt-4 text-xl font-semibold text-white">{item.title}</p>
        <p className="mt-1 text-neutral-400">{item.plain}</p>
      </div>
    </div>
  );
}

function VideoLibrary() {
  const [open, setOpen] = useState(null);
  const odd = library.length % 2 === 1;

  return (
    <>
      <div className="grid grid-cols-1 gap-1 mt-12 md:grid-cols-2 overflow-hidden rounded-2xl">
        {library.map((item, i) => (
          <VideoTile
            key={item.projectId}
            item={item}
            onOpen={setOpen}
            wide={odd && i === library.length - 1}
          />
        ))}
      </div>
      {open && <VideoLightbox item={open} onClose={() => setOpen(null)} />}
    </>
  );
}

const steps = [
  { title: "Understand", body: "Sit with the people who will use it. Find the real problem before choosing any tool." },
  { title: "Design", body: "Pick the simplest setup that fits the data — lookups, retrieval or agents." },
  { title: "Build", body: "Ship a working version fast, with safety checks from day one." },
  { title: "Prove", body: "Test on real cases and measure quality, not just how well it demos." },
  { title: "Run", body: "Deploy, monitor and keep improving it as the team uses it." },
];

const exploring = ["LLM Evaluation", "Vector Search", "Agent Deployment", "MCP Servers"];

const skills = [
  { category: "Languages", items: ["Python", "C"] },
  { category: "AI / Agents", items: ["LangChain", "LangGraph", "RAG", "Tool-use Agents", "LLMOps"] },
  { category: "Automation", items: ["n8n", "Excel Office Scripts", "Workflow Design"] },
  { category: "Infrastructure", items: ["FastAPI", "Docker", "PostgreSQL", "SQL", "Git"] },
];

export default function Testimonial() {
  return (
    <div className="c-space section-spacing">

      {/* ── See It In Action: video library ── */}
      <motion.h2 className="text-heading" {...fadeUp(0)}>
        See It In Action
      </motion.h2>
      <motion.p className="mt-4 text-neutral-400 max-w-2xl" {...fadeUp(0.1)}>
        Short demos of real systems I built. No code needed. Click any video to watch.
      </motion.p>

      <VideoLibrary />

      {/* ── How I Work: process path ── */}
      <motion.h2 className="text-heading mt-24" {...fadeUp(0)}>
        How I Work
      </motion.h2>
      <motion.p className="mt-4 text-neutral-400 max-w-2xl" {...fadeUp(0.1)}>
        From the first conversation to a system people rely on every day.
      </motion.p>

      <div className="relative grid grid-cols-1 gap-10 mt-14 md:grid-cols-5 md:gap-6">
        {/* connecting line (desktop) */}
        <motion.div
          className="absolute hidden h-px origin-left md:block top-7 left-[10%] right-[10%] bg-gradient-to-r from-purple-500/20 via-purple-400/70 to-purple-500/20"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease }}
          viewport={{ once: true, margin: "-80px" }}
        />
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.18, ease }}
            viewport={{ once: true, margin: "-60px" }}
            className="relative flex gap-5 md:flex-col md:items-center md:gap-4 md:text-center"
          >
            <span className="relative z-10 flex items-center justify-center w-14 h-14 text-xl font-bold text-white border-2 rounded-full shrink-0 border-purple-400/60 bg-midnight shadow-[0_0_24px_rgba(168,85,247,0.35)]">
              {i + 1}
            </span>
            <div>
              <p className="text-xl font-semibold text-white">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{step.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-8">
        <span className="text-sm font-semibold tracking-widest uppercase text-neutral-500">
          Currently exploring
        </span>
        {exploring.map((label) => (
          <span
            key={label}
            className="px-4 py-2 text-sm font-medium border rounded-full border-white/15 text-neutral-200 bg-white/5"
          >
            {label}
          </span>
        ))}
      </div>

      {/* ── Skills ── */}
      <motion.h2 className="text-heading mt-24" {...fadeUp(0)}>
        Skills
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {skills.map((group, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: i * 0.12, ease }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.02, borderColor: "rgba(192,132,252,0.35)" }}
            className="flex flex-col border border-white/10 rounded-2xl p-8 bg-gradient-to-b from-white/[0.06] to-transparent transition-colors duration-300 cursor-default"
          >
            <p className="text-sm font-bold tracking-widest uppercase text-lavender mb-6">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill, j) => (
                <motion.span
                  key={j}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  animate={{ y: [0, -5, 0, -3, 0] }}
                  transition={{
                    opacity: { duration: 0.3, delay: i * 0.08 + j * 0.06 },
                    scale:   { duration: 0.3, delay: i * 0.08 + j * 0.06 },
                    y: { duration: 3 + j * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 + j * 0.8 },
                  }}
                  viewport={{ once: true }}
                  className="text-sm px-4 py-2 rounded-full border border-white/15 text-neutral-200 bg-white/5 font-medium"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
