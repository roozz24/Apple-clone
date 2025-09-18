import Button from './Button';

const Hero = () => {
  return (
    <section
      className="bg-cover bg-center flex flex-col items-center justify-start pt-64 mt-8 relative min-h-[50vh] sm:min-h-[60vh] md:min-h-[80vh] lg:min-h-[100vh] xl:min-h-[120vh]"
      style={{
        backgroundImage: "url('https://www.apple.com/v/iphone-17-pro/a/images/overview/welcome/hero_endframe__xdzisdq1ppem_xlarge.jpg')"
      }}
    >
      <div className='text-center absolute bottom-4 md:bottom-10 lg:bottom-20'>
        <h1 className="text-2xl leading-none font-bold text-white md:text-5xl">iPhone 17 Pro</h1>
        <h2 className="text-xl leading-none font-bold mt-2 text-white md:text-3xl">All Out Pro.</h2>
        <div className="flex gap-4 mt-4 justify-center">
          <Button text="Learn more" type="primary" />
          <Button text="Pre order" type="secondary" />
        </div>
      </div>

    </section>
  );
};

export default Hero;