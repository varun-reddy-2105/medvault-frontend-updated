export default function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded-lg px-4 py-2 " +
        "bg-[#0F6CBD] text-white text-sm font-medium " +
        "hover:bg-[#0b5a9c] disabled:opacity-60 disabled:cursor-not-allowed " +
        "transition " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
