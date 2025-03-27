export default function Geology() {
  return (
    <div className="w-[80vw] h-[calc(100vh-75px)] flex flex-col mx-auto pt-[75px]">
      <h1 className="text-3xl font-bold">Geology</h1>
      <ul className="mt-4 space-y-2">
        <li>
          <a
            href="/geology/grade-control"
            className="text-blue-600 hover:underline"
          >
            Grade Control
          </a>
        </li>
        <li>
          <a
            href="/geology/mineral-resource"
            className="text-blue-600 hover:underline"
          >
            Mineral Resource
          </a>
        </li>
        <li>
          <a
            href="/geology/exploration"
            className="text-blue-600 hover:underline"
          >
            Exploration
          </a>
        </li>
        <li>
          <a
            href="/geology/pit-operations"
            className="text-blue-600 hover:underline"
          >
            Pit Operations
          </a>
        </li>
      </ul>
    </div>
  );
}
