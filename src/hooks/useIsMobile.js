// ============================================================
// hooks/useIsMobile.js: هل الشاشة موبايل؟ (متابعة لحظية)
// ============================================================
import { useEffect, useState } from "react";
import { MOBILE_QUERY } from "../config";

export default function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => setMobile(e.matches); // لما الشاشة تتغير (لف الموبايل مثلا)
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return mobile;
}
