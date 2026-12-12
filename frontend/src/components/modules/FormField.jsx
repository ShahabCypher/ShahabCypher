const FormField = ({
  as: Component = "input",
  label,
  error,
  required = false,
  hint = null,
  className = "",
  ...props
}) => {
  const errorId = `${props.name}-error`;

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between mb-2">
        <label
          htmlFor={props.name}
          className="block text-sm font-medium text-dark-gray dark:text-soft-white"
        >
          {label}
          {required && (
            <span className="text-red-500 ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {hint}
      </div>

      <Component
        id={props.name}
        aria-required={required || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-white/75 dark:bg-void-black/60 backdrop-blur-sm
          border border-blight/60 dark:border-bdark/60
          text-dark-gray dark:text-soft-white
          placeholder-medium-gray dark:placeholder-muted-gray
          focus:outline-none focus:ring-2 focus:ring-professional-blue dark:focus:ring-cyber-blue
          focus:border-transparent
          transition-all duration-300 shadow-enhanced
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? "ring-2 ring-red-500 border-red-500" : ""}
          ${className}
        `}
      />

      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
