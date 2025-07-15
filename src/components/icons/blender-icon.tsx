import type { SVGProps } from "react";

export function BlenderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid"
      {...props}
    >
      <path
        d="M203.1,83.3a84.2,84.2,0,0,0-150.2,95.9,84.2,84.2,0,0,0,150.2-95.9Z"
        className="fill-current text-accent"
      />
      <path
        d="M144.7,3.2,224.7,64.6a5.5,5.5,0,0,1-3.9,9.5H9.2a5.5,5.5,0,0,1-3.9-9.5L85.3,3.2a5.5,5.5,0,0,1,7.8,0l25.8,22,26-22a5.5,5.5,0,0,1,7.8,0Z"
        transform="translate(13.4 13.4)"
        className="fill-current text-primary"
      />
      <circle cx="167.7" cy="118.2" r="33.1" className="fill-current text-primary" />
      <circle cx="167.7" cy="118.2" r="8.8" fill="#fff" />
    </svg>
  );
}
