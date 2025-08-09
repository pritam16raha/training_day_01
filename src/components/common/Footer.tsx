import icFacebook from "@/assets/icons/facebook.svg";
import icLinkedin from "@/assets/icons/linkedin.svg";
import icX from "@/assets/icons/x.svg";
import icYoutube from "@/assets/icons/youtube.svg";
import Image, { type StaticImageData } from "next/image";

type SocialItem = { alt: string; src: StaticImageData | string; href: string; color: string };

const SOCIALS: SocialItem[] = [
  { alt: "Facebook", src: icFacebook, href: "#", color: "text-blue-500" },
  { alt: "LinkedIn", src: icLinkedin, href: "#", color: "text-blue-400" },
  { alt: "X", src: icX, href: "#", color: "text-sky-400" },
  { alt: "YouTube", src: icYoutube, href: "#", color: "text-red-500" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 py-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-8">
        <div className="space-y-2">
          <p>About us</p>
          <p>About Founder</p>
          <p>Contact us</p>
          <p>Team</p>
          <p>Locations</p>
        </div>
        <div className="space-y-2">
          <p>FAQ</p>
          <p>Terms &amp; Conditions</p>
          <p>Careers</p>
          <p>Solutions</p>
          <p>Our Process</p>
        </div>
        <div className="col-span-2">
          <h3 className="text-neutral-400 mb-2 font-medium">Get In Touch</h3>
          <p className="text-neutral-300 mb-4 max-w-sm">
            Taking seamless key performance indicators offline to maximise the
            long tail.
          </p>
          <div className="flex space-x-4">
      {SOCIALS.map(({ alt, src, href, color }, i) => (
        <a
          key={alt}
          href={href}
          className={`${color} hover:scale-110 transition`}
        >
          <Image
            src={src}
            alt={alt}
            width={24}
            height={24}
            priority={i < 2}
          />
        </a>
      ))}
    </div>
        </div>
      </div>
    </footer>
  );
}
