import {
  FaGithub,
  FaTwitter,
  FaFacebookF,
  FaLinkedin,
  FaYoutube,
  FaTwitch,
  FaInstagram,
  FaSnapchatGhost,
  FaTiktok,
} from "react-icons/fa";
import { socialprofils } from "../content_option";

const ICON_MAPPING: Record<string, React.ComponentType<{ size?: number }>> = {
  facebook: FaFacebookF,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  snapchat: FaSnapchatGhost,
  tiktok: FaTiktok,
  twitter: FaTwitter,
  twitch: FaTwitch,
  youtube: FaYoutube,
};

export default function SocialIcons() {
  return (
    <div className="stick_follow_ico">
      <ul>
        {(Object.keys(socialprofils) as (keyof typeof socialprofils)[]).map((key) => {
          const Icon = ICON_MAPPING[key];
          if (!Icon) return null;
          return (
            <li key={key}>
              <a href={socialprofils[key]} target="_blank" rel="noreferrer">
                <Icon size={16} />
              </a>
            </li>
          );
        })}
        <p>Follow Me</p>
      </ul>
    </div>
  );
}
