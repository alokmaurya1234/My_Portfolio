import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import type { IconType } from "react-icons";
import type { SocialIconName } from "@/types/content";

const ICONS: Record<SocialIconName, IconType> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
};

export default function SocialIcon({ name, size = 18 }: { name: SocialIconName; size?: number }) {
  const Icon = ICONS[name];
  return <Icon size={size} aria-hidden="true" />;
}
