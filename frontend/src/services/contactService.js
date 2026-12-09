export const submitContactForm = async ({ name, email, message }) => {
  try {
    const userIp = await fetch("https://api.ipify.org/?format=json")
      .then((res) => res.json())
      .then((data) => data.ip)
      .catch(() => null);

    const res = await fetch(import.meta.env.VITE_FORM_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
        userIp,
      }),
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  } catch (error) {
    throw new Error("Failed to send message. Please try again later.", {
      cause: error,
    });
  }
};
