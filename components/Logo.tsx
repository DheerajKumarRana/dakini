type Props = { tone?: "wine" | "cream"; size?: "sm" | "md" | "lg" };

const HEIGHT = { sm: 30, md: 46, lg: 72 };

/** The Dakini lettering: brand maroon on ivory, cream on maroon. */
export default function Logo({ tone = "wine", size = "md" }: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/logo/dakini-${tone}.webp`} alt="Dakini" width={900} height={318} className={`logo logo--${size}`} style={{ height: HEIGHT[size] }} />;
}
