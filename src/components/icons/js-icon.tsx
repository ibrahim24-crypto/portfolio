import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function JsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-md bg-yellow-400 font-bold text-black",
        props.className
      )}
      style={{ width: props.width, height: props.height }}
    >
      <span className="text-xl">JS</span>
    </div>
  );
}
