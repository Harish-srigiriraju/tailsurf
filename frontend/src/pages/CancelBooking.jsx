import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "../lib/axios";
import { Logo } from "../ui/ui/Logo";

const CancelBooking = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("loading"); // loading, confirming, cancelled, already, error
  const [message, setMessage] = useState("");

  useEffect(() => {
    setStatus("confirming");
  }, [token]);

  const handleCancel = async () => {
    setStatus("loading");
    try {
      const response = await axios.get(`/client/cancel/token/${token}`);
      if (response.data === "This request was already cancelled") {
        setStatus("already");
      } else {
        setStatus("cancelled");
      }
    } catch (err) {
      setStatus("error");
      setMessage(err.response?.data || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center max-w-sm py-12">
        <Logo size="sm" />

        {status === "confirming" && (
          <div className="mt-8">
            <span className="text-4xl mb-4 block">📅</span>
            <h1 className="text-lg font-bold text-gray-900 mt-3">Cancel your request?</h1>
            <p className="text-sm text-gray-500 mt-2 mb-6">
              This will cancel your appointment with the pet sitter. They will be notified via email.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleCancel}
                className="px-5 py-2.5 text-sm font-bold text-white bg-red-500 rounded-full hover:bg-red-600 transition"
              >
                Yes, cancel request
              </button>
              <Link to="/">
                <button className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                  Keep request
                </button>
              </Link>
            </div>
            <p className="text-[10px] text-gray-400 mt-6">
              This request is directly with the pet sitter. Tailsurf is a software tool and is not a party to this arrangement.
            </p>
          </div>
        )}

        {status === "loading" && (
          <div className="mt-8">
            <span className="text-3xl animate-spin inline-block">⏳</span>
            <p className="text-sm text-gray-500 mt-3">Cancelling your request...</p>
          </div>
        )}

        {status === "cancelled" && (
          <div className="mt-8">
            <span className="text-4xl mb-4 block">✅</span>
            <h1 className="text-lg font-bold text-gray-900 mt-3">Request cancelled</h1>
            <p className="text-sm text-gray-500 mt-2">
              Your request has been cancelled. Both you and the pet sitter will receive a confirmation email.
            </p>
            <Link to="/" className="text-sm text-[#43623D] font-semibold hover:underline mt-4 inline-block">
              Go to Tailsurf
            </Link>
          </div>
        )}

        {status === "already" && (
          <div className="mt-8">
            <span className="text-4xl mb-4 block">ℹ️</span>
            <h1 className="text-lg font-bold text-gray-900 mt-3">Already cancelled</h1>
            <p className="text-sm text-gray-500 mt-2">This request was already cancelled.</p>
            <Link to="/" className="text-sm text-[#43623D] font-semibold hover:underline mt-4 inline-block">
              Go to Tailsurf
            </Link>
          </div>
        )}

        {status === "error" && (
          <div className="mt-8">
            <span className="text-4xl mb-4 block">❌</span>
            <h1 className="text-lg font-bold text-gray-900 mt-3">Something went wrong</h1>
            <p className="text-sm text-gray-500 mt-2">{message || "This cancellation link may be invalid or expired."}</p>
            <Link to="/" className="text-sm text-[#43623D] font-semibold hover:underline mt-4 inline-block">
              Go to Tailsurf
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CancelBooking;
