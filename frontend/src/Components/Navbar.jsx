import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="w-full bg-[#0D1117] h-16 flex px-6 py-2 items-center justify-between">
      <Link to={'/'} className="text-[#E6EDF3] tracking-tight font-bold text-md">
        AI-Powered Code Reviewer
      </Link>
      <div className="flex items-center gap-4">
      
      </div>
    </div>
  );
}

export default Navbar;
