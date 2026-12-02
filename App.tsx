import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BottomBar, TopBar } from './components/PresentationChrome';
import { Slide01Cover } from './components/slides/Slide01Cover';
import { Slide02Facilitator } from './components/slides/Slide02Facilitator';
import { Slide03ToolsMap } from './components/slides/Slide03ToolsMap';
import { Slide04PromptAnatomy } from './components/slides/Slide04PromptAnatomy';
import { Slide05NotebookLM } from './components/slides/Slide05NotebookLM';
import { Slide06SimulatorTemplate } from './components/slides/Slide06SimulatorTemplate';
import { Slide07LivePractice } from './components/slides/Slide07LivePractice';
import { Slide08Closing } from './components/slides/Slide08Closing';
import { SLIDES_META } from './data/slidesData';

const TOTAL_SLIDES = SLIDES_META.length;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
      if (clamped === currentSlide) return;
      setDirection(clamped > currentSlide ? 1 : -1);
      setCurrentSlide(clamped);
    },
    [currentSlide]
  );

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  const handleNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  // Sync fullscreen state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if iframe permissions disallow fullscreen
    }
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide01Cover onGoToSlide={goToSlide} />;
      case 1:
        return <Slide02Facilitator />;
      case 2:
        return <Slide03ToolsMap />;
      case 3:
        return <Slide04PromptAnatomy />;
      case 4:
        return <Slide05NotebookLM />;
      case 5:
        return <Slide06SimulatorTemplate />;
      case 6:
        return <Slide07LivePractice />;
      case 7:
        return <Slide08Closing onRestart={() => goToSlide(0)} />;
      default:
        return <Slide01Cover onGoToSlide={goToSlide} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#172554] flex flex-col">
      <TopBar onGoToSlide={goToSlide} />

      <main className="flex-1 pt-20 pb-20 flex items-center justify-center overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomBar
        currentIndex={currentSlide}
        totalSlides={TOTAL_SLIDES}
        isFullscreen={isFullscreen}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoToSlide={goToSlide}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}
