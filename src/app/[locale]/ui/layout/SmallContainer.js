export default function Container({ children }) {
  return (
    <div className="max-w-[1190px] mx-auto px-6 w-full h-full xs:px-4">
      {children}
    </div>
  );
}
