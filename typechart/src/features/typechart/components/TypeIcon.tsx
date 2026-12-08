import Image from "next/image";
import { capitalize, type TypeName } from "@/lib/types";

export default function TypeIcon({
  type,
  size = 40,
  className = "",
}: {
  type: TypeName;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={`/icons/types/${type}.svg`}
      alt={`${capitalize(type)} type icon`}
      width={size}
      height={size}
      className={className}
      draggable={false}
    />
  );
}
