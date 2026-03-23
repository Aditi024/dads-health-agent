"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faSpinner } from "@fortawesome/free-solid-svg-icons";

const PROFILE_KEY = "dha-profile";

export default function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (pathname === "/onboarding") {
      setReady(true);
      return;
    }

    const stored = localStorage.getItem(PROFILE_KEY);
    if (stored) {
      const profile = JSON.parse(stored);
      if (profile.onboarded) {
        setReady(true);
        return;
      }
    }

    router.replace("/onboarding");
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="text-center">
          <FontAwesomeIcon icon={faHeart} className="w-10 h-10 text-primary mb-3" />
          <p className="text-xl font-bold text-text-secondary flex items-center gap-2 justify-center">
            <FontAwesomeIcon icon={faSpinner} className="w-5 h-5 animate-spin" />
            Loading...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
