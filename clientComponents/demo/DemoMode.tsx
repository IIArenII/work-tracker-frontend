"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type DemoModeValue = { isDemo: boolean; showDemoNotice: () => void };

const DemoModeContext = createContext<DemoModeValue>({
  isDemo: false,
  showDemoNotice: () => {},
});

export const useDemoMode = () => useContext(DemoModeContext);

/** True when the back end refused a write because the account is a demo one. */
export async function isDemoRefusal(res: Response): Promise<boolean> {
  if (res.status !== 403) return false;
  const body = await res.clone().json().catch(() => null);
  return body?.code === "DEMO_READ_ONLY";
}

/**
 * Tells demo visitors that they can look but not change anything. This is only
 * for clarity: the back end is what refuses their writes.
 */
export default function DemoMode({
  isDemo,
  children,
}: {
  isDemo: boolean;
  children: React.ReactNode;
}) {
  const [noticeVisible, setNoticeVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const showDemoNotice = useCallback(() => {
    clearTimeout(timer.current);
    setNoticeVisible(true);
    timer.current = setTimeout(() => setNoticeVisible(false), 4000);
  }, []);

  const value = useMemo(
    () => ({ isDemo, showDemoNotice }),
    [isDemo, showDemoNotice]
  );

  return (
    <DemoModeContext.Provider value={value}>
      {isDemo && (
        <p className="mb-6 inline-block px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-xl text-xs font-bold text-indigo-700">
          Demo account, view only
        </p>
      )}
      {children}
      <div
        role="status"
        className="fixed bottom-6 inset-x-4 z-[200] flex justify-center pointer-events-none"
      >
        {noticeVisible && (
          <p className="px-5 py-3 bg-slate-900 text-white text-sm font-bold rounded-2xl shadow-xl">
            This is switched off in the demo account
          </p>
        )}
      </div>
    </DemoModeContext.Provider>
  );
}
