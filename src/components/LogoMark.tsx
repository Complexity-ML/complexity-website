import Image from "next/image";
import { cn } from "@/lib/utils";

export default function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/icon.svg"
      alt=""
      width={36}
      height={36}
      className={cn("size-9 shrink-0", className)}
    />
  );
}
