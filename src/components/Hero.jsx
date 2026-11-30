import 'boxicons/css/boxicons.min.css';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <main className="relative flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-6rem)] px-5 sm:px-10 lg:px-20 text-white overflow-hidden">

      {/* Left Content */}
      <div
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
        className="z-10 flex flex-col items-start text-center sm:text-left mt-32 sm:mt-40 md:mt-28 lg:mt-0 max-w-2xl w-full"
      >
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-wider leading-snug sm:leading-tight">
          Where Ideas
          <br className="hidden sm:block" />
          Become Code
        </h1>

        {/* Description */}
        <p className="mt-6 text-sm sm:text-base md:text-lg tracking-wide text-gray-300 max-w-md sm:max-w-xl md:max-w-2xl">
          Great products start with bold ideas. We turn those ideas into reality by combining modern design principles, clean code, and the latest technologies. Whether it’s a website, an app, or a complete digital ecosystem, we ensure every solution is crafted to inspire, perform, and scale.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-12 w-full sm:w-auto">
          <a
            href="#"
            className="border py-2 sm:py-3 px-5 rounded-full text-sm sm:text-base font-semibold tracking-wider transition-all duration-300 hover:text-[#4E23CF] hover:bg-white text-center"
          >
            Documentation <i className="bx bx-link-external"></i>
          </a>
          <a
            href="#"
            className="border py-2 sm:py-3 px-5 rounded-full text-sm sm:text-base font-semibold tracking-wider transition-all duration-300 hover:text-white hover:bg-[#4E23CF] bg-white text-[#4E23CF] text-center"
          >
            Get Started <i className="bx bx-link-external"></i>
          </a>
        </div>
      </div>

      {/* 3D Robot */}
      <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] flex justify-center lg:justify-end mt-16 lg:mt-0">
        <Spline
          data-aos="fade-zoom-in"
          data-aos-easing="ease-in-back"
          data-aos-delay="300"
          data-aos-offset="0"
          data-aos-duration="6000"
          className="w-full h-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-3xl"
          scene="https://prod.spline.design/qG6MWrqxPlaQ0F7O/scene.splinecode"
        />
      </div>
    </main>
  );
};

export default Hero;
