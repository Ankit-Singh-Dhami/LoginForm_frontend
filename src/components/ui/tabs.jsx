// src/components/ui/tabs.jsx

import { useState } from "react";

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);
  const tabs = [];

  // Clone children to pass context
  const enhancedChildren = children.map((child) => {
    if (child.type === TabsList) {
      return { ...child, props: { ...child.props, active, setActive } };
    }
    if (child.type === TabsContent && child.props.value === active) {
      tabs.push(child);
    }
    return child;
  });

  return (
    <div className="w-full">
      {enhancedChildren.find((c) => c.type === TabsList)}
      {tabs}
    </div>
  );
}

export function TabsList({ children, active, setActive }) {
  return (
    <div className="flex space-x-2 border-b mb-3">
      {children.map((child) =>
        child.type === TabsTrigger
          ? { ...child, props: { ...child.props, active, setActive } }
          : child
      )}
    </div>
  );
}

export function TabsTrigger({ value, active, setActive, children }) {
  const isActive = active === value;
  return (
    <button
      onClick={() => setActive(value)}
      className={`px-4 py-2 rounded-t-md text-sm font-medium transition ${
        isActive
          ? "bg-white border border-b-0 text-black"
          : "bg-gray-100 text-gray-500 hover:text-black"
      }`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children }) {
  return <div className="p-3 bg-white rounded-b-md">{children}</div>;
}
