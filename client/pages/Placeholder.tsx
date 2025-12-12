import { useLocation } from "react-router-dom";

export default function Placeholder() {
  const location = useLocation();
  const pageName = location.pathname.split("/").filter(Boolean).pop() || "Page";
  const formattedName = pageName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md px-6">
        <div className="mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {formattedName}
        </h1>
        <p className="text-gray-600 mb-6">
          This page is coming soon. We're working on bringing you great content
          for {formattedName.toLowerCase()}.
        </p>
        <div className="space-y-3 text-sm text-gray-600">
          <p>
            In the meantime, explore other sections using the navigation menu
            above.
          </p>
          <p className="text-xs">
            Want to help fill in this page? Let us know by reaching out through
            the Contact Us page.
          </p>
        </div>
      </div>
    </div>
  );
}
