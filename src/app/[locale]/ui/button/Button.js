export default function Button({ children }) {
  return (
    <button className="outline_btn px-6 py-[10px] font-bold text-white bg-surfaceDark border border-surfaceDark rounded-[32px] transition-all duration-100 hover:bg-brand hover:border-brand">
      {children}
    </button>
  );
}
