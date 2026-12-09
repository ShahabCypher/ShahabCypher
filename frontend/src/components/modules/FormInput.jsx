const FormInput = ({ label, error, ...props }) => {
  return (
    <div className="w-full">
      <label
        htmlFor={props.name}
        className="block text-sm font-medium text-dark-gray dark:text-soft-white mb-2 text-shadow-enhanced"
      >
        {label}
      </label>

      <input
        id={props.name}
        {...props}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-light-gray/80 dark:bg-card-dark/80 backdrop-blur-sm
          border border-blight/50 dark:border-bdark/50
          text-dark-gray dark:text-soft-white
          placeholder-medium-gray dark:placeholder-muted-gray
          focus:outline-none focus:ring-2 focus:ring-professional-blue dark:focus:ring-cyber-blue
          focus:border-transparent
          transition-all duration-300 shadow-enhanced
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? "ring-2 ring-red-500 border-red-500" : ""}
        `}
      />

      {error && (
        <p className="mt-2 text-sm text-red-500 text-shadow-enhanced">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;
