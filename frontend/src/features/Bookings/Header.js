import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail } from "react-icons/fi";
import ContactModal from "../../ui/modal/ContactModal";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";

function Header() {
  const userName = sessionStorage.getItem('userName');
  const userId = new URLSearchParams(window.location.search).get('userId') || sessionStorage.getItem('bookingUserId');
  const [showContact, setShowContact] = useState(false);
  const [formData, setFormData] = useState();
  const [messageSent, setMessageSent] = useState(false);

  const handleSendEmail = async () => {
    try {
      const response = await sendEmail(userId, { name: formData.name, email: formData.email, message: formData.message });
      toastr.success("Message sent!");
      setMessageSent(true);
      setTimeout(() => setShowContact(false), 3000);
    } catch (err) {
      toastr.error("Couldn't send your message. Please try again.");
    }
  };

  return (
    <header className="px-6 py-4 bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-sm font-bold text-gray-900">
            {userName ? `${userName}'s Pet Sitting` : "Pet Sitting Services"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowContact(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#655CBC] rounded-full hover:opacity-90 transition whitespace-nowrap"
          >
            <FiMail className="text-xs text-white" />
            <span className="text-[11px] font-semibold text-white">Contact {userName || "Sitter"}</span>
          </button>
        </div>
      </div>

      {showContact && (
        <ContactModal
          isOpen={showContact}
          onClose={() => { setShowContact(false); setMessageSent(false); }}
          adminName={userName || "Sitter"}
          handleSend={handleSendEmail}
          formValues={(val) => setFormData(val)}
          success={messageSent}
        />
      )}
    </header>
  );
}

export default Header;
