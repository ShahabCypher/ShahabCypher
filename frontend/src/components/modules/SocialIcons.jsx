import { FaGithub, FaTelegram, FaInstagram, FaDiscord } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const links = [
  { href: "https://github.com/ShahabCypher", label: "GitHub", Icon: FaGithub },
  { href: "https://t.me/ShahabCypher", label: "Telegram", Icon: FaTelegram },
  { href: "https://instagram.com/shahabcypher", label: "Instagram", Icon: FaInstagram },
  { href: "https://discordapp.com/users/654402138700644372", label: "Discord", Icon: FaDiscord },
  { href: "https://x.com/ShahabCypher", label: "X", Icon: BsTwitterX },
];

// Also used in the mobile menu, with different spacing
export const SocialLinks = ({ className }) => (
  <div
    className={`flex items-center gap-6 text-muted-gray dark:text-medium-gray text-2xl *:hover:text-professional-blue *:dark:hover:text-cyber-blue *:transition-all *:duration-300 ${className}`}
  >
    {links.map(({ href, label, Icon }) => (
      <a key={href} href={href} target="_blank" aria-label={label}>
        <Icon />
      </a>
    ))}
  </div>
);

const SocialIcons = ({ mobile = false }) => {
  return (
    <div className={`w-full ${mobile ? "block lg:hidden" : "hidden lg:block"}`}>
      <div className="w-full flex justify-center items-center mt-5">
        <div
          className={`border-t border-blight dark:border-bdark ${
            mobile ? "w-2/5 mr-3" : "w-1/2"
          }`}
        ></div>
        <span
          className={`text-medium-gray dark:text-muted-gray text-sm font-medium ${
            mobile ? "block" : "hidden"
          }`}
        >
          or
        </span>
        <div
          className={`border-t border-blight dark:border-bdark ${
            mobile ? "w-2/5 ml-3" : "w-1/2"
          }`}
        ></div>
      </div>
      <div className="w-full flex flex-col justify-center items-center mt-6">
        <p className="text-medium-gray dark:text-muted-gray font-medium">
          You can {!mobile && "also "} reach me on:
        </p>
        <SocialLinks className="mt-5" />
      </div>
    </div>
  );
};

export default SocialIcons;
