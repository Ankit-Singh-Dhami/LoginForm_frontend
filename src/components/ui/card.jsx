// src/components/ui/card.jsx

export function Card({ children, className }) {
  return (
    <div
      className={`rounded-2xl shadow-md border border-gray-200 bg-white p-4 ${
        className || ""
      }`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children }) {
  return <div className="mb-3 border-b pb-2">{children}</div>;
}

export function CardTitle({ children }) {
  return <h2 className="text-lg font-semibold">{children}</h2>;
}

export function CardContent({ children }) {
  return <div className="text-gray-700">{children}</div>;
}

export function CardDescription({ children }) {
  return <p className="text-sm text-gray-500">{children}</p>;
}
