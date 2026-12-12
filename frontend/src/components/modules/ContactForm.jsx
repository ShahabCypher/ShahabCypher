import { Send, CheckCircle, AlertCircle } from "lucide-react";

import FormInput from "components/modules/FormInput";
import FormTextarea from "components/modules/FormTextarea";
import useContactForm from "hooks/useContactForm";
import { submitContactForm } from "services/contactService";

const ContactForm = () => {
  const {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useContactForm(submitContactForm);

  return (
    <div className="bg-light-gray/70 dark:bg-card-dark/80 backdrop-blur-md border border-blight/50 dark:border-bdark/50 p-8 rounded-2xl shadow-backdrop transition-all duration-300">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <FormInput
          label="Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.name}
          placeholder="Your full name"
          required
          disabled={isSubmitting}
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          placeholder="your.email@example.com"
          required
          disabled={isSubmitting}
        />

        <FormTextarea
          label="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.message}
          placeholder="Tell me about your project or just say hello..."
          rows={5}
          required
          disabled={isSubmitting}
        />

        {/* Submit Status Messages */}
        {submitStatus === "success" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl transition-all duration-300"
          >
            <CheckCircle
              className="text-green-600 dark:text-green-400 shrink-0"
              size={20}
            />
            <p className="text-green-700 dark:text-green-300 text-sm">
              Message sent successfully! I'll get back to you soon.
            </p>
          </div>
        )}

        {submitStatus === "error" && (
          <div
            role="alert"
            aria-live="assertive"
            className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl transition-all duration-300"
          >
            <AlertCircle className="text-red-600 dark:text-red-400 shrink-0" size={20} />
            <p className="text-red-700 dark:text-red-300 text-sm">
              Failed to send message. Please try again later.
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 font-medium rounded-xl cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-professional-blue to-success-green dark:from-cyber-blue dark:to-matrix-green text-white dark:text-dark-gray shadow-enhanced hover:shadow-glow-blue dark:hover:shadow-glow-cyan focus:ring-professional-blue dark:focus:ring-cyber-blue backdrop-blur-sm border border-professional-blue/30 dark:border-cyber-blue/30 px-6 py-4 text-lg w-full"
        >
          {isSubmitting ? (
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : (
            <Send size={20} />
          )}
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
