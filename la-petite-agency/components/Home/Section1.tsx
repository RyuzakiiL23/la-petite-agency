'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import { useEffect, useRef } from 'react';
import Section2 from './Section2';
import Link from '@/components/LocaleLink';
import Image from 'next/image';
import WorkGrid from '@/components/Works/WorkGrid';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

// Second of each card's video shown while it is not hovered, by card number.
const restFrame: Record<number, number> = { 1: 34, 2: 2, 3: 1, 4: 9 };

export default function Section1() {
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const screenWidth = window.innerWidth;
  useEffect(() => { }, [screenWidth])

  // Scroll-based animation
  useGSAP(() => {
    if (!scrollRef.current) return;

    const boxes = gsap.utils.toArray<HTMLElement>(scrollRef.current.querySelectorAll('.box-scroll'));
    const scroller = window.matchMedia('(pointer: coarse)').matches ? '#app-scroll' : window;

    boxes.forEach((box) => {
      gsap.fromTo(
        box,
        { x: screenWidth }, // Start: completely off-screen to the right
        {
          x: screenWidth > 1000 ? -screenWidth : 4 * -screenWidth, // End: completely off-screen to the left
          ease: 'none', // Keep it linear for smooth scroll
          scrollTrigger: {
            scroller,
            trigger: box.parentElement, // the box itself is held in place by CSS sticky
            start: 'top 20%', // where the 60vh box is centred
            end: '+=2000', // end after scrolling 2000px
            scrub: true,
          },
        }
      );
    });


    ScrollTrigger.refresh();
  }, []);

  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);

  // Touch screens have no hover: play the card that is in the middle of the screen.
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          const video = target as HTMLVideoElement;
          const index = videosRef.current.indexOf(video);
          if (isIntersecting) {
            if (restFrame[index]) video.currentTime = 0;
            video.play().catch(() => { }); // refused in battery saver mode
          } else if (!video.paused) {
            video.pause();
            video.currentTime = restFrame[index] ?? 0;
          }
        });
      },
      { rootMargin: '0px -49% 0px -49%' }, // a thin strip down the centre
    );
    videosRef.current.forEach((video) => video && observer.observe(video));
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = (index: number) => {
    if (restFrame[index]) videosRef.current[index]!.currentTime = 0;
    videosRef.current[index]?.play();
  };

  const handleMouseLeave = (index: number) => {
    videosRef.current[index]?.pause();
    videosRef.current[index]!.currentTime = restFrame[index] ?? 0; // back to the resting frame
  };

  // Regular animation (runs immediately)
  // useGSAP(() => {
  //   gsap.from('.box', {
  //     x: 500,
  //     repeat: -1,
  //     yoyo: true,
  //     rotation: 360,
  //     duration: 2,
  //   });
  // }, []);

  return (
    <>
      {/* Infinite animation */}
      {/* <div className='h-[1200px] bg-white w-full'>
        <div className="app relative h-screen w-[100vw] bg-blue-400">
          <div className="box bg-pink-400 h-40 w-40 rounded-xl"></div>
          <div className="box border border-primary h-40 w-40 rounded-xl"></div>
        </div>
      </div> */}

      {/* Scroll animation */}
      <div className='h-full w-full overflow-x-clip'>
        <div className='absolute left-1/2 -translate-x-1/2 bg-[#0b0913] pt-20 h-[2500px]'>
          <div className="sticky top-1/2 -translate-y-1/2 flex items-center justify-center">
            <p className="text-5xl md:text-6xl lg:text-7xl text-center text-white sm:min-w-[600px]">{t('home.tagline1')} <br /> {t('home.tagline2')}</p>
          </div>
          <div className='absolute h-[1000px] w-full bg-linear-to-t from-[#0b0913] via-[#0b0913] to-white/0 bottom-0'></div>
        </div>
        <div className='h-96 w-full relative'>
          <div className='absolute h-28 w-28 md:h-40 md:w-40 top-10 left-3/5 lg:translate-x-2/3 translate-x-3/4'>
            <Image
              src="/images/section1/2.png"
              alt="Placeholder"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className='absolute h-20 w-20 md:h-28 md:w-28 top-40 left-3/5 lg:translate-x-4/20 translate-x-3/2'>
            <Image
              src="/images/section1/1.webp"
              alt="Placeholder"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className='absolute sm:h-60 sm:w-60 h-40 top-[-30px] w-40 sm:right-4/7 right-3/4 sm:-translate-x-1/2'>
            <Image
              src="/images/section1/3.png"
              alt="Placeholder"
              layout="fill"
              objectFit="cover"
            />
          </div>

        </div>
        <div dir="ltr" className="app relative h-screen overflow-x-clip" ref={scrollRef}>
          {/* Card height plus the 2000px it stays on screen */}
          <div className="h-[calc(60vh+2000px)]">
          <div className="box-scroll sticky top-[20vh] w-fit flex gap-10 justify-center">

            {/* 1 - Branding - Matjarify */}
            <Link
              href="/branding"
              className="block border border-primary h-[60vh] w-[35vh] rounded-xl overflow-hidden hover:w-[45vh] hover:scale-y-110 transition-all ease-out duration-300 flex-none cursor-pointer relative"
              onMouseEnter={() => handleMouseEnter(1)}
              onMouseLeave={() => handleMouseLeave(1)}
            >
              <video
                ref={(el) => { videosRef.current[1] = el; }}
                src={`/videos/matjarify-vertical-web.mp4#t=${restFrame[1]}`}
                preload="metadata"
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              ></video>
              <div dir="auto" className="absolute bottom-0 left-0 p-4 text-white bg-gradient-to-t from-black/70 to-transparent w-full">
                <p className="text-sm font-semibold">{t('home.kinds.branding')}</p>
                <p className="text-2xl font-extrabold">Matjarify</p>
                <span className="text-xs opacity-80">{t('home.createdBy')}</span>
              </div>
            </Link>

            {/* 2 - Design - Verdant */}
            <Link
              href="/designs"
              className="block border border-primary h-[60vh] w-[35vh] rounded-xl overflow-hidden hover:w-[46vh] hover:scale-y-110 transition-all ease-out duration-300 flex-none cursor-pointer relative"
              onMouseEnter={() => handleMouseEnter(2)}
              onMouseLeave={() => handleMouseLeave(2)}
            >
              <video
                ref={(el) => { videosRef.current[2] = el; }}
                src={`/videos/verdant-vertical-web.mp4#t=${restFrame[2]}`}
                preload="metadata"
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              ></video>
              <div dir="auto" className="absolute bottom-0 left-0 p-4 text-white bg-gradient-to-t from-black/70 to-transparent w-full">
                <p className="text-sm font-semibold">{t('home.kinds.design')}</p>
                <p className="text-2xl font-extrabold">Verdant</p>
                <span className="text-xs opacity-80">{t('home.createdBy')}</span>
              </div>
            </Link>

            {/* 3 - Website - Equibest */}
            <Link
              href="/websites"
              className="block border border-primary h-[60vh] w-[35vh] rounded-xl overflow-hidden hover:w-[45vh] hover:scale-y-110 transition-all ease-out duration-300 flex-none cursor-pointer relative"
              onMouseEnter={() => handleMouseEnter(3)}
              onMouseLeave={() => handleMouseLeave(3)}
            >
              <video
                ref={(el) => { videosRef.current[3] = el; }}
                src={`/videos/equibest-vertical-web.mp4#t=${restFrame[3]}`}
                preload="metadata"
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              ></video>
              <div dir="auto" className="absolute bottom-0 left-0 p-4 text-white bg-gradient-to-t from-black/70 to-transparent w-full">
                <p className="text-sm font-semibold">{t('home.kinds.website')}</p>
                <p className="text-2xl font-extrabold">Equibest</p>
                <span className="text-xs opacity-80">{t('home.createdBy')}</span>
              </div>
            </Link>

            {/* 4 - Deploying and hosting */}
            <Link
              href="/hosting"
              className="block border border-primary h-[60vh] w-[35vh] rounded-xl overflow-hidden hover:w-[45vh] hover:scale-y-110 transition-all ease-out duration-300 flex-none cursor-pointer relative"
              onMouseEnter={() => handleMouseEnter(4)}
              onMouseLeave={() => handleMouseLeave(4)}
            >
              <video
                ref={(el) => { videosRef.current[4] = el; }}
                src={`/videos/deploy-vertical-web.mp4#t=${restFrame[4]}`}
                preload="metadata"
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              ></video>
              <div dir="auto" className="absolute bottom-0 left-0 p-4 pt-16 text-white bg-gradient-to-t from-black from-40% via-black/80 via-65% to-transparent w-full">
                <p className="text-sm font-semibold">{t('home.kinds.deploying')}</p>
                <p className="text-2xl font-extrabold">{t('home.deployTitle')}</p>
                <span className="text-xs opacity-80">{t('home.createdBy')}</span>
              </div>
            </Link>

          </div>
          </div>
        </div>
        <Section2 />
        <WorkGrid category="websites" preview />
        <WorkGrid category="designs" preview />
        <WorkGrid category="branding" preview />
      </div>
    </>
  );
}
