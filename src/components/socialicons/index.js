import React from "react";
import "./style.css";
import { Skeleton } from "../Skeleton";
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
  FaFilePdf
} from "react-icons/fa";
import { useFetchData } from "../../service/data_service";

const ICON_MAPPING = {
  default: FaFilePdf,
  facebook: FaFacebookF,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  snapchat: FaSnapchatGhost,
  tiktok: FaTiktok,
  twitter: FaTwitter,
  twitch: FaTwitch,
  youtube: FaYoutube
};

export const Socialicons = () => {
  const { data, loading, error } = useFetchData();
        if (loading) {
          return (
            <div className="stick_follow_icon">
              <div className="skeleton skeleton-circle" style={{ width: '20px', height: '150px', borderRadius: '10px' }} />
            </div>
          );
        }
        if (error || !data) return null;

  return (
    <div className="stick_follow_icon">
      <ul>
        {Object.entries(data.personal_data.social_links).map(([platform, url]) => {
          const IconComponent = ICON_MAPPING[platform] || ICON_MAPPING.default;
          return (
            <li key={platform}>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={platform}>
                <IconComponent />
              </a>
            </li>
          );
        })}
      </ul>
      <p>Follow Me</p>
    </div>
  );
};
