const Button = ({ text, type = 'primary' }) => {
  const baseStyle = 'px-3 py-1 md:px-5 md:py-2 text-sm font-semibold rounded-full';
  const primaryStyle = 'bg-blue-600 text-white hover:bg-blue-700';
  const secondaryStyle = 'bg-gray-800 bg-opacity-80 text-white hover:bg-gray-700';

  return (
    <button className={`${baseStyle} ${type === 'primary' ? primaryStyle : secondaryStyle}`}>
      {text}
    </button>
  );
};

export default Button;