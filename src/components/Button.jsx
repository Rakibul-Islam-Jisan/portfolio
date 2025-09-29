


const Button = ({ btnText, className }) => {
 

  return (
    <button
      
      className={`btn cursor-pointer  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] active:shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]   font-bold text-orange-600 px-6 py-3 rounded-lg ${className}`}
    >
      {btnText}
    </button>
  );
};

export default Button;
