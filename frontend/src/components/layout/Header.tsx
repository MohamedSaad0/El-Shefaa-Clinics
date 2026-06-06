import { useTranslation } from "react-i18next";
import { Bell, Plus, UserPlus } from "lucide-react";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const { t, i18n } = useTranslation("translation");

  const isArabic = i18n.language === "ar";

  const toggleLanguage = () => {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  // Compute today's date in the Hijri calendar using the browser's Intl API.
  // ar-SA with ca-islamic produces the correct Arabic Hijri format automatically.
  const hijriDate = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
      {/* Left side: page title + date  */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold text-gray-800">{title}</h1>
        <span className="text-sm text-gray-500">{hijriDate}</span>
      </div>

      {/* Right side: language toggle, compliance badges, action buttons + notification bell*/}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleLanguage}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          {isArabic ? "EN" : "عربى"}
        </button>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200">
            ✓ ZATCA
          </span>
          <span className="flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200">
            ✓ NPHIES
          </span>
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Plus size={14} />
          {t("header.newAppointment")}
        </button>

        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white rounded-lg bg-brand transition-colors">
          <UserPlus size={14} />
          {t("header.newPatient")}
        </button>

        <button
          className="relative text-gray-500 hover:text-gray-700 transition-colors bg-grey-500 border border-gray-300 rounded-lg px-3 py-1"
          aria-label={t("header.notifications")}
        >
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
