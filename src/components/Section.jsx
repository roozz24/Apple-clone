import Button from './Button';

const Section = ({ title, subtitle, bgImage, textColor = 'black' }) => {
  return (
    <section
      className="w-full bg-cover bg-center flex flex-col items-center justify-start min-h-[50vh] sm:min-h-[90vh] md:min-h-[100vh] lg:min-h-[100vh] xl:min-h-[120vh] relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className='text-center absolute bottom-0 sm:bottom-12 md:bottom-10 lg:bottom-16'>
        <h1 className={`text-xl sm:text-2xl md:text-5xl leading-none mt-4 font-bold ${textColor === 'white' ? 'text-white' : 'text-black'}`}>{title}</h1>
        <h2 className={`text-lg sm:text-xl md:text-2xl leading-none mt-2 ${textColor === 'white' ? 'text-white' : 'text-black'}`}>{subtitle}</h2>
        <div className="flex gap-4 mt-2 justify-center">
          <Button text="Learn more" type="primary" />
          <Button text="Buy" type="secondary" />
        </div>
      </div>

    </section>
  );
};

export default Section;