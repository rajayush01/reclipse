// src/components/ScrollStack.tsx
import React, { useLayoutEffect, useRef, useCallback, ReactNode } from "react";
import Lenis from "lenis";

interface ScrollStackItemProps {
  children: ReactNode;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ 
  children, 
  itemClassName = "" 
}) => (
  <div
    className={`scroll-stack-card bg-white relative w-full max-w-[95vw] mx-auto my-3 rounded-2xl shadow-2xl box-border origin-top will-change-transform overflow-hidden ${itemClassName}`.trim()}
    style={{
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d',
    }}
  >
    {children}
  </div>
);

interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  itemDistance = 150,
  itemScale = 0.04,
  itemStackDistance = 40,
  stackPosition = "15%",
  scaleEndPosition = "10%",
  baseScale = 0.92,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const lastTransformsRef = useRef(new Map<number, { 
    translateY: number; 
    scale: number; 
    opacity: number; 
    blur: number 
  }>());
  const isUpdatingRef = useRef(false);

  const calculateProgress = useCallback((
    scrollTop: number, 
    start: number, 
    end: number
  ): number => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  }, []);

  const parsePercentage = useCallback((
    value: string | number, 
    containerHeight: number
  ): number => {
    if (typeof value === 'string' && value.includes('%')) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return parseFloat(value.toString());
  }, []);

  const updateCardTransforms = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !cardsRef.current.length || isUpdatingRef.current) return;

    isUpdatingRef.current = true;

    const scrollTop = scroller.scrollTop;
    const containerHeight = scroller.clientHeight;
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight);

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const cardTop = card.offsetTop;
      const triggerStart = cardTop - stackPositionPx - (itemStackDistance * i);
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = cardTop - stackPositionPx - (itemStackDistance * i);
      
      const nextCardIndex = i + 1;
      let pinEnd = cardTop + containerHeight * 2;
      if (nextCardIndex < cardsRef.current.length) {
        const nextCard = cardsRef.current[nextCardIndex];
        const nextCardTop = nextCard.offsetTop;
        pinEnd = nextCardTop - stackPositionPx - (itemStackDistance * nextCardIndex) - 100;
      }

      const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd);
      const targetScale = baseScale + (i * itemScale);
      const scale = 1 - scaleProgress * (1 - targetScale);

      let translateY = 0;
      let opacity = 1;
      let blur = 0;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;
      
      if (scrollTop < pinStart) {
        translateY = 0;
        opacity = 1;
        blur = 0;
      } else if (isPinned) {
        translateY = scrollTop - cardTop + stackPositionPx + (itemStackDistance * i);
        opacity = 1;
        
        // Find topmost visible card
        let topmostCardIndex = i;
        for (let j = cardsRef.current.length - 1; j >= 0; j--) {
          const otherCard = cardsRef.current[j];
          const otherCardTop = otherCard.offsetTop;
          const otherPinStart = otherCardTop - stackPositionPx - (itemStackDistance * j);
          if (scrollTop >= otherPinStart) {
            topmostCardIndex = j;
            break;
          }
        }
        
        // Apply blur to cards behind the topmost
        if (i < topmostCardIndex) {
          blur = Math.min((topmostCardIndex - i) * 1.5, 8);
        } else {
          blur = 0;
        }
      } else if (scrollTop > pinEnd) {
        // Card fades out completely when next card arrives
        translateY = pinEnd - cardTop + stackPositionPx + (itemStackDistance * i);
        const fadeProgress = Math.min((scrollTop - pinEnd) / 300, 1);
        const easeOut = 1 - Math.pow(1 - fadeProgress, 2);
        opacity = Math.max(1 - (easeOut * 1.5), 0);
        translateY -= easeOut * 100;
        blur = easeOut * 10;
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        opacity: Math.round(opacity * 100) / 100,
        blur: Math.round(blur * 10) / 10
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged = !lastTransform || 
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.opacity - newTransform.opacity) > 0.01 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.1;

      if (hasChanged) {
        const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale})`;
        card.style.transform = transform;
        card.style.opacity = newTransform.opacity.toString();
        card.style.filter = `blur(${newTransform.blur}px)`;
        
        lastTransformsRef.current.set(i, newTransform);
      }
    });

    isUpdatingRef.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    calculateProgress,
    parsePercentage,
  ]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const setupLenis = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const lenis = new Lenis({
      wrapper: scroller,
      content: scroller.querySelector('.scroll-stack-inner') as HTMLElement,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
      infinite: false,
      wheelMultiplier: 1,
      lerp: 0.1,
      syncTouch: true,
      syncTouchLerp: 0.1,
    });

    lenis.on('scroll', handleScroll);

    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameRef.current = requestAnimationFrame(raf);
    };
    animationFrameRef.current = requestAnimationFrame(raf);

    lenisRef.current = lenis;
    return lenis;
  }, [handleScroll]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const cards = Array.from(
      scroller.querySelectorAll(".scroll-stack-card")
    ) as HTMLElement[];
    cardsRef.current = cards;

    cards.forEach((card, i) => {
      // Add substantial spacing between cards for scrollability
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance + 600}px`;
      } else {
        // Extra margin on last card to ensure it's fully scrollable
        card.style.marginBottom = `120vh`;
      }
      card.style.willChange = 'transform, opacity, filter';
      card.style.transformOrigin = 'top center';
      card.style.backfaceVisibility = 'hidden';
      card.style.transform = 'translateZ(0)';
    });

    setupLenis();
    updateCardTransforms();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
    };
  }, [itemDistance, setupLenis, updateCardTransforms]);

  return (
    <div
      className={`relative w-full h-full overflow-y-auto ${className}`.trim()}
      ref={scrollerRef}
      style={{ 
        overscrollBehavior: 'contain',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
    >
      <style>{`
        .relative.w-full.h-full.overflow-y-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="scroll-stack-inner pt-[20vh] px-4 md:px-6 lg:px-8 pb-[40vh]">
        {children}
      </div>
    </div>
  );
};

export default ScrollStack;