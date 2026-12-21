import { useEffect } from "react";

const BOOK30_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0jIHXg7E5PbTuYBSIx_v-favqgu3ByhTjF3moehSgHAbjG4MtcK1fedvmuMfFBhuaXnI7ARrfs";

export default function Book30Page() {
  useEffect(() => {
    window.location.replace(BOOK30_URL);
  }, []);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center gap-6">
      <p className="text-[length:var(--text-body)] text-foreground">Opening the booking calendar</p>
      <a
        href={BOOK30_URL}
        className="btn-link inline-flex items-center justify-center rounded-full bg-primary-cta text-white px-6 py-3 font-semibold text-sm hover:opacity-90 transition-opacity"
      >
        Book your call
      </a>
    </div>
  );
}
