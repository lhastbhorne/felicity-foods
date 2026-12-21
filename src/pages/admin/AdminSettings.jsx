import { useEffect, useState } from "react";
import {
  Building2,
  Landmark,
  ShieldCheck,
  Pencil,
  X,
  Save,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  LockKeyhole,
} from "lucide-react";

import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  verifyBeforeUpdateEmail,
  updatePassword,
} from "firebase/auth";

import { db } from "../../services/firebase/firebase";
import { useAdminAuth } from "../../context/useAdminAuth";

const SETTINGS_REF = doc(db, "settings", "store");

const initialSettings = {
  businessName: "Felicity Food Ventures",
  parentCompany: "AS Felicity Ventures Limited",
  businessEmail: "ffv.paystack@gmail.com",
  whatsappNumber: "2348147020274",
  phoneNumber: "08147020274",
  businessAddress: "",
  bankName: "",
  accountName: "",
  accountNumber: "",
};

const modalTitles = {
  business: "Edit Business Information",
  payment: "Edit Payment Details",
  security: "Account & Security",
};

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  description,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123D2B] focus:ring-2 focus:ring-[#123D2B]/10"
      />

      {description && (
        <p className="mt-1.5 text-xs leading-5 text-gray-500">{description}</p>
      )}
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="mt-0.5 rounded-lg bg-[#123D2B]/5 p-2 text-[#123D2B]">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function SettingsCard({ icon: Icon, title, description, onEdit, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-[#123D2B]/10 p-3 text-[#123D2B]">
            <Icon size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#123D2B]">{title}</h2>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              {description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#123D2B]/15 px-3 py-2 text-xs font-semibold text-[#123D2B] transition hover:bg-[#123D2B] hover:!text-white"
        >
          <Pencil size={14} />
          Edit
        </button>
      </div>

      <div className="mt-5 divide-y divide-gray-100">{children}</div>
    </section>
  );
}

function EditModal({
  title,
  children,
  onClose,
  onSubmit,
  saving,
  submitLabel = "Save Changes",
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
          <h2 className="text-lg font-bold text-[#123D2B]">{title}</h2>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="space-y-5 p-5 sm:p-6">{children}</div>

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#245B3E] hover:!text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {saving ? "Saving..." : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminSettings() {
  const { user } = useAdminAuth();

  const [settings, setSettings] = useState(initialSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [activeModal, setActiveModal] = useState("");
  const [formData, setFormData] = useState(initialSettings);

  const [securityData, setSecurityData] = useState({
    currentPassword: "",
    newEmail: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        const snapshot = await getDoc(SETTINGS_REF);

        if (snapshot.exists()) {
          setSettings({
            ...initialSettings,
            ...snapshot.data(),
          });
        }
      } catch (error) {
        console.error("Failed to load settings:", error);

        setMessage({
          type: "error",
          text: "Unable to load settings. Please refresh and try again.",
        });
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function openModal(type) {
    setMessage({ type: "", text: "" });

    if (type === "security") {
      setSecurityData({
        currentPassword: "",
        newEmail: user?.email || "",
        newPassword: "",
        confirmPassword: "",
      });
    } else {
      setFormData({ ...settings });
    }

    setActiveModal(type);
  }

  function closeModal() {
    if (saving) return;

    setActiveModal("");
    setSecurityData({
      currentPassword: "",
      newEmail: user?.email || "",
      newPassword: "",
      confirmPassword: "",
    });
  }

  function handleFormChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSecurityChange(event) {
    const { name, value } = event.target;

    setSecurityData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSettingsSave(event) {
    event.preventDefault();

    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const accountNumber = formData.accountNumber.trim();
      const whatsappNumber = formData.whatsappNumber.replace(/\D/g, "");

      if (
        formData.businessEmail &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail.trim())
      ) {
        throw new Error("Enter a valid business email address.");
      }

      if (whatsappNumber && !/^\d{10,15}$/.test(whatsappNumber)) {
        throw new Error(
          "Enter a valid WhatsApp number with country code, without the + sign.",
        );
      }

      if (accountNumber && !/^\d{10}$/.test(accountNumber)) {
        throw new Error("Bank account number must contain 10 digits.");
      }

      const updatedSettings = {
        ...formData,
        businessName: formData.businessName.trim(),
        parentCompany: formData.parentCompany.trim(),
        businessEmail: formData.businessEmail.trim(),
        whatsappNumber,
        phoneNumber: formData.phoneNumber.trim(),
        businessAddress: formData.businessAddress.trim(),
        bankName: formData.bankName.trim(),
        accountName: formData.accountName.trim(),
        accountNumber,
      };

      await setDoc(
        SETTINGS_REF,
        {
          ...updatedSettings,
          updatedAt: serverTimestamp(),
          updatedBy: user?.uid || "",
        },
        { merge: true },
      );

      setSettings(updatedSettings);
      setActiveModal("");

      setMessage({
        type: "success",
        text: "Information updated successfully.",
      });
    } catch (error) {
      console.error("Failed to save settings:", error);

      setMessage({
        type: "error",
        text: error.message || "Unable to save changes.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleSecuritySave(event) {
    event.preventDefault();

    if (!user || !user.email) {
      setMessage({
        type: "error",
        text: "Administrator account could not be identified.",
      });
      return;
    }

    const { currentPassword, newEmail, newPassword, confirmPassword } =
      securityData;

    if (!currentPassword) {
      setMessage({
        type: "error",
        text: "Enter your current password to continue.",
      });
      return;
    }

    if (!newEmail.trim() && !newPassword) {
      setMessage({
        type: "error",
        text: "Enter a new email address or a new password.",
      });
      return;
    }

    if (
      newEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail.trim())
    ) {
      setMessage({
        type: "error",
        text: "Enter a valid new email address.",
      });
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setMessage({
        type: "error",
        text: "Your new password must contain at least 6 characters.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage({
        type: "error",
        text: "The new passwords do not match.",
      });
      return;
    }

    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      // Verify the administrator's current password.
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword,
      );

      await reauthenticateWithCredential(user, credential);

      // Request email change through Firebase verification.
      if (
        newEmail.trim() &&
        newEmail.trim().toLowerCase() !== user.email.toLowerCase()
      ) {
        await verifyBeforeUpdateEmail(user, newEmail.trim());
      }

      // Update password after successful reauthentication.
      if (newPassword) {
        await updatePassword(user, newPassword);
      }

      setActiveModal("");

      setSecurityData({
        currentPassword: "",
        newEmail: user.email || "",
        newPassword: "",
        confirmPassword: "",
      });

      setMessage({
        type: "success",
        text:
          newEmail.trim() &&
          newEmail.trim().toLowerCase() !== user.email.toLowerCase()
            ? "Your email change verification link has been sent. Complete verification to update your login email."
            : "Administrator password updated successfully.",
      });
    } catch (error) {
      console.error("Failed to update administrator account:", error);

      let errorMessage = "Unable to update account details. Please try again.";

      if (
        error.code === "auth/wrong-password" ||
        error.code === "auth/invalid-credential"
      ) {
        errorMessage = "Your current password is incorrect.";
      } else if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email address is already in use.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Choose a stronger password.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "The email address is invalid.";
      } else if (error.code === "auth/requires-recent-login") {
        errorMessage =
          "Please sign in again before changing your account details.";
      } else if (error.code === "auth/operation-not-allowed") {
        errorMessage = "This account provider does not support this operation.";
      }

      setMessage({
        type: "error",
        text: errorMessage,
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <LoaderCircle className="animate-spin text-[#123D2B]" size={32} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#123D2B]">Settings</h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your business information, payment details and administrator
          account.
        </p>
      </div>

      {message.text && (
        <div
          className={`flex items-start gap-3 rounded-xl border p-4 ${
            message.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
          )}

          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      {/* Business Information */}
      <SettingsCard
        icon={Building2}
        title="Business Information"
        description="Contact and identity details displayed across the website."
        onEdit={() => openModal("business")}
      >
        <InfoRow
          icon={Building2}
          label="Business Name"
          value={settings.businessName}
        />

        <InfoRow
          icon={Building2}
          label="Parent Company"
          value={settings.parentCompany}
        />

        <InfoRow
          icon={Mail}
          label="Business Email"
          value={settings.businessEmail}
        />

        <InfoRow
          icon={MessageCircle}
          label="WhatsApp Number"
          value={settings.whatsappNumber}
        />

        <InfoRow
          icon={Phone}
          label="Phone Number"
          value={settings.phoneNumber}
        />

        <InfoRow
          icon={MapPin}
          label="Business Address"
          value={settings.businessAddress}
        />
      </SettingsCard>

      {/* Payment Details */}
      <SettingsCard
        icon={Landmark}
        title="Payment & Bank Details"
        description="Bank information used when preparing customer payment instructions."
        onEdit={() => openModal("payment")}
      >
        <InfoRow icon={Landmark} label="Bank Name" value={settings.bankName} />

        <InfoRow
          icon={Building2}
          label="Account Name"
          value={settings.accountName}
        />

        <InfoRow
          icon={LockKeyhole}
          label="Account Number"
          value={settings.accountNumber}
        />
      </SettingsCard>

      {/* Account and Security */}
      <SettingsCard
        icon={ShieldCheck}
        title="Account & Security"
        description="Manage the administrator login email and password."
        onEdit={() => openModal("security")}
      >
        <InfoRow
          icon={Mail}
          label="Administrator Login Email"
          value={user?.email}
        />

        <InfoRow icon={LockKeyhole} label="Password" value="••••••••••••" />

        <p className="py-3 text-xs leading-5 text-gray-500">
          Your administrator password is securely managed by Firebase
          Authentication. It is never displayed or stored in Firestore.
        </p>
      </SettingsCard>

      {/* Edit Modals */}
      {activeModal === "business" && (
        <EditModal
          title={modalTitles.business}
          onClose={closeModal}
          onSubmit={handleSettingsSave}
          saving={saving}
        >
          <FormField
            label="Business Name"
            name="businessName"
            value={formData.businessName}
            onChange={handleFormChange}
            required
          />

          <FormField
            label="Parent Company"
            name="parentCompany"
            value={formData.parentCompany}
            onChange={handleFormChange}
          />

          <FormField
            label="Business Email"
            name="businessEmail"
            type="email"
            value={formData.businessEmail}
            onChange={handleFormChange}
          />

          <FormField
            label="WhatsApp Number"
            name="whatsappNumber"
            value={formData.whatsappNumber}
            onChange={handleFormChange}
            description="Include your country code without the + sign."
          />

          <FormField
            label="Phone Number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleFormChange}
          />

          <div>
            <label
              htmlFor="businessAddress"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Business Address
            </label>

            <textarea
              id="businessAddress"
              name="businessAddress"
              value={formData.businessAddress}
              onChange={handleFormChange}
              rows={3}
              placeholder="Enter business address"
              className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#123D2B] focus:ring-2 focus:ring-[#123D2B]/10"
            />
          </div>
        </EditModal>
      )}

      {activeModal === "payment" && (
        <EditModal
          title={modalTitles.payment}
          onClose={closeModal}
          onSubmit={handleSettingsSave}
          saving={saving}
        >
          <FormField
            label="Bank Name"
            name="bankName"
            value={formData.bankName}
            onChange={handleFormChange}
            placeholder="Enter bank name"
            required
          />

          <FormField
            label="Account Name"
            name="accountName"
            value={formData.accountName}
            onChange={handleFormChange}
            placeholder="Enter account name"
            required
          />

          <FormField
            label="Account Number"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleFormChange}
            placeholder="Enter 10-digit account number"
            required
          />
        </EditModal>
      )}

      {activeModal === "security" && (
        <EditModal
          title={modalTitles.security}
          onClose={closeModal}
          onSubmit={handleSecuritySave}
          saving={saving}
          submitLabel="Update Account"
        >
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Current login email</p>

            <p className="mt-1 break-all text-sm font-semibold text-[#123D2B]">
              {user?.email || "No email available"}
            </p>
          </div>

          <FormField
            label="Current Password"
            name="currentPassword"
            type="password"
            value={securityData.currentPassword}
            onChange={handleSecurityChange}
            placeholder="Enter your current password"
            required
          />

          <div className="border-t border-gray-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-[#123D2B]">
              Change Login Email
            </h3>

            <FormField
              label="New Email Address"
              name="newEmail"
              type="email"
              value={securityData.newEmail}
              onChange={handleSecurityChange}
              placeholder="Enter new login email"
              description="Firebase will send a verification link to the new email address."
            />
          </div>

          <div className="border-t border-gray-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-[#123D2B]">
              Change Password
            </h3>

            <div className="space-y-5">
              <FormField
                label="New Password"
                name="newPassword"
                type="password"
                value={securityData.newPassword}
                onChange={handleSecurityChange}
                placeholder="Enter new password"
                description="Use at least 6 characters."
              />

              <FormField
                label="Confirm New Password"
                name="confirmPassword"
                type="password"
                value={securityData.confirmPassword}
                onChange={handleSecurityChange}
                placeholder="Confirm new password"
              />
            </div>
          </div>

          <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
            Your current password is required to verify your identity before
            changing account details. Leave the new email or password unchanged
            if you do not want to update it.
          </p>
        </EditModal>
      )}
    </div>
  );
}
