"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faPills,
  faUtensils,
  faGripVertical,
  faCalendarWeek,
  faDumbbell,
  faAppleWhole,
  faBookOpen,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

const tabs = [
  { label: "Home", href: "/", icon: faHouse },
  { label: "Medicines", href: "/medications", icon: faPills },
  { label: "Recipes", href: "/recipes", icon: faUtensils },
  { label: "More", href: "#more", icon: faGripVertical },
];

const moreLinks = [
  { label: "Meal Plan", href: "/meal-plan", icon: faCalendarWeek },
  { label: "Workouts", href: "/workouts", icon: faDumbbell },
  { label: "Foods Guide", href: "/foods", icon: faAppleWhole },
  { label: "Education", href: "/education", icon: faBookOpen },
  { label: "Profile", href: "/profile", icon: faUser },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [showMore, setShowMore] = useState(false);

  const isMoreActive = moreLinks.some((l) => pathname.startsWith(l.href));

  if (pathname === "/onboarding") return null;

  return (
    <>
      {showMore && (
        <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)}>
          <div className="absolute bottom-20 left-0 right-0 bg-card mx-3 rounded-2xl shadow-2xl border border-border p-3 z-50" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-2 gap-2">
              {moreLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setShowMore(false)}
                  className={`flex items-center gap-3 p-4 rounded-xl font-bold text-base transition-colors ${
                    pathname.startsWith(link.href)
                      ? "bg-primary/10 text-primary"
                      : "bg-bg hover:bg-primary/5 text-text"
                  }`}
                >
                  <FontAwesomeIcon icon={link.icon} className="w-5 h-5" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border" style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}>
        <div className="flex justify-around items-center h-[72px] max-w-lg mx-auto">
          {tabs.map((tab) => {
            const isActive = tab.href === "/" ? pathname === "/" : tab.href === "#more" ? isMoreActive : pathname.startsWith(tab.href);
            const isMore = tab.href === "#more";

            return (
              <button
                key={tab.label}
                onClick={() => {
                  if (isMore) {
                    setShowMore(!showMore);
                  } else {
                    setShowMore(false);
                    router.push(tab.href);
                  }
                }}
                className={`flex flex-col items-center justify-center gap-1 min-w-[72px] min-h-[52px] rounded-xl transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-text-secondary hover:text-primary"
                }`}
              >
                <FontAwesomeIcon icon={tab.icon} className="w-6 h-6" />
                <span className={`text-xs font-bold ${isActive ? "text-primary" : ""}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
