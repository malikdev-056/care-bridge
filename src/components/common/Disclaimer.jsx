export default function Disclaimer({ className = "" }) {
  return (
    <p
      className={`rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-amber-900 ${className}`}
    >
      This is not a diagnosis. This information is for educational purposes and does not replace advice from a qualified
      healthcare professional.
    </p>
  );
}