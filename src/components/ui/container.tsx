import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Sayfa genişliğini ve yan boşlukları tek yerden yönetir. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1600px] px-5 md:px-10", className)} {...props} />;
}
