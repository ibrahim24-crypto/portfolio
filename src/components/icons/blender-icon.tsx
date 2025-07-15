import type { SVGProps } from "react";

export function BlenderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M21.23,9.45,13,5.13a2.43,2.43,0,0,0-2,0L2.77,9.45A2.5,2.5,0,0,0,1.5,11.9v.2A2.5,2.5,0,0,0,4,14.28l8.24,4.32a2.43,2.43,0,0,0,2,0L22.5,14.28a2.5,2.5,0,0,0,0-4.58Z"
        className="text-primary fill-current"
      />
      <path
        d="M21,11.23a1.49,1.49,0,0,0-1.25.72L12,16.27V19.5a1.5,1.5,0,0,0,3,0V17.3l5.53-2.9a1.5,1.5,0,0,0-1-2.62,1.42,1.42,0,0,0-.28,0l-5.75,3V13.5a1.5,1.5,0,0,0-2.85-1,1.48,1.48,0,0,0-.15,1v4.3l-5.53-2.9a1.5,1.5,0,1,0-1.55,2.77L11,20.45a1.48,1.48,0,0,0,1.55.16,1.44,1.44,0,0,0,.45-.31l8-4.2a1.5,1.5,0,0,0,.23-2.33A1.48,1.48,0,0,0,21,11.23Z"
        className="text-accent fill-current"
      />
      <path
        d="M12.06,16.83a1.53,1.53,0,1,1,1.54-1.53A1.54,1.54,0,0,1,12.06,16.83Z"
        className="text-primary fill-current"
      />
    </svg>
  );
}