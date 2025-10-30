import React, { useContext, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { NavBarContext } from '../../context/NavContext.jsx';

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenRef = useRef(null);
  const { navOpen, setNavOpen } = useContext(NavBarContext);

  useEffect(() => {
    console.log('NavOpen state:', navOpen); // Debugging
  }, [navOpen]);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // GSAP Animation function
      function gsapAnimation() {
        tl.fromTo(
          '.stairing',
          { height: 0 }, // Start with height 0
          {
            delay: 0.5,
            height: '100%', // Animate to full height
            stagger: {
              amount: 0.3,
            },
          }
        );

        tl.from('.Link', {
          rotateX: 90,
          opacity: 0,
          stagger: {
            amount: 0.25,
          },
        });
        tl.from('.navlink', {
          opacity: 0,
        });
      }

      // Reset and play animation when navOpen is true
      if (navOpen) {
        gsap.set('.stairing', { height: 0 }); // Reset stair height
        gsap.to('#fullScreenNav', {
          display: 'block',
           onComplete: () => {
            tl = gsap.timeline(); // Recreate timeline before animation
            gsapAnimation();
          },
        //   onComplete: () => gsapAnimation(), // Call animation after display
        });
      } else {
        gsap.to('#fullScreenNav', {
          display: 'none',
          delay: 0.5,
        });
      }

      return () => {
        tl.kill(); // Cleanup timeline on unmount
      };
    },
    [navOpen]
  );

  return navOpen ? (
    <div
      ref={fullScreenRef}
      id="fullScreenNav"
      className="text-white overflow-hidden h-full w-full z-50 absolute bg-black"
    >
      <div className="h-screen w-full fixed">
        <div className="h-full w-full  flex ">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className="navlink flex w-full justify-between items-start">
          <div className="">
            <div className=" w-38">
              <svg
                className="w-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 103 44"
              >
                <path
                  fill="white"
                  fillRule="evenodd"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </div>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className="h-32 w-32  relative cursor-pointer "
          >
            <div className="h-36 w-0.5 -rotate-45 origin-top bg-[#D3FD50] absolute"></div>
            <div className="h-36 w-0.5 right-0 rotate-45 origin-top bg-[#D3FD50] absolute"></div>
          </div>
        </div>
        <div className="py-5">
          <div className="link origin-top  relative  border-t-1 border-white ">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.6] pt-8 uppercase pb-3">
              WORK
            </h1>
            <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative  border-t-1 border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.6] pt-8 pb-3 uppercase">
              WORK
            </h1>
            <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top  relative  border-t-1 border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.6] pt-8 uppercase pb-3">
              WORK
            </h1>
            <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative  border-y-1 border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.6] pt-8 pb-3 uppercase">
              WORK
            </h1>
            <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.10] pt-8 uppercase">
                  SEE EVERYTHING
                </h2>
                <img
                  className="h-28 rounded-full shrink-0 w-96 object-cover"
                  src="https://k72.ca/uploads/vlcsnap-2021-04-21-16h11m49s996.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;
};

export default FullScreenNav;