import FormField from "components/modules/FormField";

const MAX_MESSAGE_LENGTH = 4000;

const FormTextarea = ({ value = "", ...props }) => {
  const length = value.length;
  const isOverLimit = length > MAX_MESSAGE_LENGTH;

  return (
    <FormField
      as="textarea"
      value={value}
      className="resize-none"
      hint={
        <span
          className={`text-xs ${
            isOverLimit
              ? "text-red-500 font-medium"
              : "text-medium-gray dark:text-muted-gray"
          }`}
        >
          {length} / {MAX_MESSAGE_LENGTH}
        </span>
      }
      {...props}
    />
  );
};

export default FormTextarea;
