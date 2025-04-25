export default function NavBarTailwind() {
  return (
    <>
      <div className="w-full max-w-7xl mx-auto">
        <div className="navbar bg-base-100 shadow-sm z-50 top-0">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl">Geology Division</a>
          </div>
          <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <details className="relative">
                  <summary>Geology</summary>
                  <ul className="bg-base-100 rounded-t-none p-2 z-50">
                    <li>
                      <a href="/geology/grade-control">Grade Control</a>
                    </li>
                    <li>
                      <a href="/geology/mineral-resource">Mineral Resource</a>
                    </li>
                    <li>
                      <a href="/geology/exploration">Exploration</a>
                    </li>
                    <li>
                      <a href="/geology/pit-operations">Pit Operations</a>
                    </li>
                  </ul>
                </details>
              </li>
              <li>
                <details>
                  <summary>Geotechnical</summary>
                  <ul className="bg-base-100 rounded-t-none p-2">
                    <li>
                      <a>Engineering Geology</a>
                    </li>
                    <li>
                      <a>Hydrogeology</a>
                    </li>
                    <li>
                      <a>SSR Monitoring</a>
                    </li>
                  </ul>
                </details>
              </li>
              <li>
                <a>About</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
