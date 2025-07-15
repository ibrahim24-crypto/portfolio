import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function JsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-md font-bold text-primary",
        props.className
      )}
      style={{ width: props.width, height: props.height }}
    >
      <span className="text-xl">()</span>
    </div>
  );
}
