export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-100 p-4 space-y-3 border-r">
      <div className="font-semibold text-blue-600">Menu</div>
      <ul className="space-y-2">
        <li className="hover:bg-blue-50 p-2 rounded-md cursor-pointer">Face Scan</li>
        <li className="hover:bg-blue-50 p-2 rounded-md cursor-pointer">GPS Check</li>
        <li className="hover:bg-blue-50 p-2 rounded-md cursor-pointer">Analytics</li>
      </ul>
    </aside>
  );
}
