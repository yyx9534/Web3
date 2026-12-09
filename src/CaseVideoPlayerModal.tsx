import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ExternalLink, ChevronLeft, ChevronRight, Loader2, Play, Layers } from "lucide-react";
import type { CaseStudy } from "./App";
import { useLanguage } from "./i18n";
import { trackSiteEvent } from "./lib/analytics";

interface CaseVideoPlayerModalProps {
  activeCase: CaseStudy | null;
  playableCases: CaseStudy[];
  onSelectCase: (nextCase: CaseStudy) => void;
  onClose: () => void;
  initialFrameIndex?: number;
}

const isDirectVideoFile = (url: string) => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);

const resolveEmbedSrc = (rawUrl: string): string => {
  const vimeoMatch = rawUrl.match(/(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
  }

  const ytMatch = rawUrl.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i
  );
  if (ytMatch) {
    return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`;
  }

  return rawUrl;
};

const getPlatformHint = (
  activeCase: CaseStudy,
  lang: "en" | "nl" | "zh"
): string => {
  const url = activeCase.embedUrl;
  if (!url && activeCase.galleryImages?.length) {
    return lang === "zh"
      ? `AI 视频分镜序列参考（共 ${activeCase.galleryImages.length} 帧）`
      : lang === "nl"
      ? `AI Video Storyboard Referentie (${activeCase.galleryImages.length} frames)`
      : `AI Video Storyboard Reference (${activeCase.galleryImages.length} frames)`;
  }
  if (!url) {
    return lang === "zh"
      ? "直连影院播放器"
      : lang === "nl"
      ? "Directe Cinema Speler"
      : "Direct Cinema Player";
  }
  if (/vimeo\.com/i.test(url)) {
    return lang === "zh"
      ? "Vimeo 高清直连播放 · 无需登录"
      : lang === "nl"
      ? "Directe Vimeo Stream · Geen Login Vereist"
      : "Direct Vimeo Stream · No Login Required";
  }
  if (/youtube\.com|youtu\.be/i.test(url)) {
    return lang === "zh"
      ? "YouTube 高清直连播放 · 无需登录"
      : lang === "nl"
      ? "Directe YouTube Stream · Geen Login Vereist"
      : "Direct YouTube Stream · No Login Required";
  }
  if (isDirectVideoFile(url)) {
    return lang === "zh"
      ? "HTML5 原生母带播放"
      : lang === "nl"
      ? "Directe HTML5 Master Playback"
      : "Direct HTML5 Master Playback";
  }
  return lang === "zh"
    ? "交互展映播放器"
    : lang === "nl"
    ? "Interactieve Showcase Speler"
    : "Interactive Showcase Player";
};

export const CaseVideoPlayerModal = ({
  activeCase,
  playableCases,
  onSelectCase,
  onClose,
  initialFrameIndex = 0,
}: CaseVideoPlayerModalProps) => {
  const { lang, t } = useLanguage();
  const [isFrameLoading, setIsFrameLoading] = useState(true);
  const [frameIdx, setFrameIdx] = useState(initialFrameIndex);

  useEffect(() => {
    if (activeCase) {
      setIsFrameLoading(true);
      const maxLen = activeCase.galleryImages?.length || 1;
      setFrameIdx(Math.min(Math.max(0, initialFrameIndex), maxLen - 1));
      trackSiteEvent("Case Film Opened", { caseId: activeCase.id, title: activeCase.title.slice(0, 80) });
    }
  }, [activeCase?.id, initialFrameIndex]);

  const currentIndex = activeCase
    ? playableCases.findIndex((item) => item.id === activeCase.id)
    : -1;
  const hasMultiple = playableCases.length > 1 && currentIndex !== -1;
  const gallery = activeCase?.galleryImages || [];
  const isStoryboardMode = Boolean(activeCase && !activeCase.embedUrl && gallery.length > 0);
  const activeFrame = gallery[frameIdx] || gallery[0];

  const handlePrevCase = () => {
    if (!hasMultiple) return;
    const prevIdx = currentIndex === 0 ? playableCases.length - 1 : currentIndex - 1;
    onSelectCase(playableCases[prevIdx]);
  };

  const handleNextCase = () => {
    if (!hasMultiple) return;
    const nextIdx = currentIndex === playableCases.length - 1 ? 0 : currentIndex + 1;
    onSelectCase(playableCases[nextIdx]);
  };

  const handlePrevFrame = () => {
    if (gallery.length <= 1) return;
    setFrameIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNextFrame = () => {
    if (gallery.length <= 1) return;
    setFrameIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!activeCase) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        if (isStoryboardMode && gallery.length > 1) {
          handlePrevFrame();
        } else {
          handlePrevCase();
        }
      } else if (e.key === "ArrowRight") {
        if (isStoryboardMode && gallery.length > 1) {
          handleNextFrame();
        } else {
          handleNextCase();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCase, currentIndex, playableCases.length, isStoryboardMode, gallery.length]);

  const resolvedSrc = activeCase?.embedUrl ? resolveEmbedSrc(activeCase.embedUrl) : "";
  const canDisplay = Boolean(activeCase && (activeCase.embedUrl || gallery.length > 0));

  return (
    <AnimatePresence>
      {canDisplay && activeCase && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#161514]/92 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing case study: ${activeCase.title}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#1C1B1A] text-[#F6F4EF] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Theater Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex items-start justify-between gap-4 bg-[#161514]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#D94E28] mb-1">
                  {isStoryboardMode ? (
                    <Layers size={10} className="shrink-0" />
                  ) : (
                    <Play size={10} className="fill-current shrink-0" />
                  )}
                  <span>{activeCase.tag}</span>
                  <span className="text-white/30" aria-hidden="true">·</span>
                  <span className="text-[#F6F4EF]/60 truncate">{activeCase.clientCategory}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-serif text-white leading-snug truncate">
                  {activeCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close player"
                className="w-9 h-9 shrink-0 flex items-center justify-center border border-white/15 text-[#F6F4EF]/75 hover:text-white hover:border-[#D94E28] hover:bg-[#D94E28] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Viewport: Embedded Cinema Video OR AI Storyboard Sequence Viewer */}
            {isStoryboardMode && activeFrame ? (
              <div className="flex flex-col bg-[#0D0D0C]">
                <div className="relative w-full aspect-video max-h-[58vh] bg-[#0D0D0C] overflow-hidden flex items-center justify-center">
                  <img
                    key={activeFrame.src}
                    src={activeFrame.src}
                    alt={activeFrame.caption || activeCase.title}
                    className="w-full h-full object-contain bg-black"
                  />

                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevFrame}
                        aria-label={t("Previous frame", "上一镜头", "Vorig frame")}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#141413]/80 hover:bg-[#D94E28] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFrame}
                        aria-label={t("Next frame", "下一镜头", "Volgend frame")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#141413]/80 hover:bg-[#D94E28] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}

                  <div className="absolute top-3 left-3 bg-[#141413]/85 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-white border border-white/10">
                    {activeFrame.label || `${String(frameIdx + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`}
                  </div>
                </div>

                {/* Storyboard Caption + Clickable Filmstrip */}
                <div className="px-5 sm:px-7 py-3 bg-[#161514] border-t border-white/10 flex flex-col gap-3">
                  {activeFrame.caption && (
                    <div className="flex items-center justify-between gap-3 text-xs text-[#F6F4EF]/85 font-light">
                      <span>{activeFrame.caption}</span>
                      <span className="text-[11px] font-mono text-[#D94E28] shrink-0 tabular-nums">
                        {String(frameIdx + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {gallery.map((frame, fIdx) => (
                      <button
                        key={frame.src}
                        type="button"
                        onClick={() => setFrameIdx(fIdx)}
                        className={`relative shrink-0 w-24 aspect-video overflow-hidden border transition-all cursor-pointer ${
                          fIdx === frameIdx
                            ? "border-[#D94E28] ring-1 ring-[#D94E28]"
                            : "border-white/15 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={frame.src}
                          alt={frame.label || `Frame ${fIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 left-1 bg-[#141413]/85 px-1.5 py-0.5 text-[9px] font-mono text-white">
                          {frame.label || String(fIdx + 1).padStart(2, "0")}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full aspect-video max-h-[68vh] bg-[#0D0D0C]">
                {isDirectVideoFile(resolvedSrc) ? (
                  <video
                    key={resolvedSrc}
                    src={resolvedSrc}
                    poster={activeCase.image}
                    controls
                    autoPlay
                    playsInline
                    onLoadedData={() => setIsFrameLoading(false)}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <>
                    {isFrameLoading && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0D0D0C] text-[#F6F4EF]/70">
                        <Loader2 size={24} className="animate-spin text-[#D94E28]" />
                        <span className="text-[11px] font-mono uppercase tracking-widest">
                          {t("Loading Cinema Stream...", "正在加载高清视频流...", "Video stream laden...")}
                        </span>
                      </div>
                    )}
                    <iframe
                      key={activeCase.id}
                      src={resolvedSrc}
                      title={activeCase.title}
                      onLoad={() => setIsFrameLoading(false)}
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="w-full h-full border-0 bg-black"
                    />
                  </>
                )}
              </div>
            )}

            {/* Footer Controls & Direct Link */}
            <div className="px-5 sm:px-7 py-3.5 border-t border-white/10 bg-[#161514] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevCase}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-[#F6F4EF]/80 hover:text-white hover:border-[#D94E28] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={13} />
                      <span>{t("Prev", "上一部", "Vorige")}</span>
                    </button>
                    <span className="text-[11px] font-mono text-[#F6F4EF]/50 tabular-nums px-1">
                      {String(currentIndex + 1).padStart(2, "0")} / {String(playableCases.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextCase}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-[#F6F4EF]/80 hover:text-white hover:border-[#D94E28] transition-colors cursor-pointer"
                    >
                      <span>{t("Next", "下一部", "Volgende")}</span>
                      <ChevronRight size={13} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 ml-auto">
                <span className="hidden md:inline text-[11px] font-mono text-[#F6F4EF]/45">
                  {getPlatformHint(activeCase, lang)} · {t("Press ESC to close", "按 ESC 键关闭", "Druk op ESC om te sluiten")}
                </span>
                {activeCase.externalLink && (
                  <a
                    href={activeCase.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#D94E28] hover:bg-[#F6F4EF] text-white hover:text-[#141413] text-[11px] font-mono uppercase tracking-wider transition-colors font-medium"
                  >
                    <span>{activeCase.externalLink.label}</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
