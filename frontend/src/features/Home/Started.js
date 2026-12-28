import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth";

export const Started = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleClaim = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    if (isAuthenticated()) {
      navigate("/register/username");
    } else {
      navigate(`/register?username=${encodeURIComponent(username)}`);
    }
  };

  return (
    <div className="w-full py-12 lg:py-28 px-6 sm:px-10 bg-white">
      <div className="max-w-[800px] mx-auto">
        {/* Pink organic blob */}
        <div className="relative rounded-[32px] sm:rounded-[60px] overflow-hidden py-10 lg:py-24 px-5 sm:px-8" style={{ background: '#655CBC' }}>
          <div className="relative z-10 text-center">
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-6">
              Get your page today
            </h2>

            <form onSubmit={handleClaim} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
              <div className="flex items-center bg-white rounded-full px-5 py-3.5 flex-1 w-full shadow-sm border border-gray-200">
                <span className="text-gray-600 text-sm font-mono font-semibold whitespace-nowrap">tailsurf.com/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30))}
                  placeholder="username"
                  maxLength={30}
                  className="bg-transparent border-none outline-none text-gray-900 text-sm font-mono flex-1 ml-0.5 placeholder:text-gray-400 w-full"
                />
              </div>
              <button
                type="submit"
                className="whitespace-nowrap font-semibold rounded-full text-sm px-7 py-3.5 transition-all duration-200 transform hover:scale-[1.05] w-full sm:w-auto shadow-sm"
                style={{ background: '#C8F169', color: '#1a3a2a' }}
              >
                Claim your page
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
