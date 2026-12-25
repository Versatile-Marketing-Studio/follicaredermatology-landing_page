const measurementId = "G-XPENK5LZ0R";
const pixelId = "1863689104662624";
let originalAddress: string | undefined;

export function appointmentAddress() {
  return originalAddress ?? window.location.href;
}

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
};

const browser = () => window as Window & {
  dataLayer?: IArguments[];
  fbq?: Pixel;
  _fbq?: Pixel;
};

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = src;
  document.head.appendChild(script);
}

function gtag(...args: unknown[]) {
  if (!args.length) return;
  // Google expects the arguments object, including its command and parameters.
  // eslint-disable-next-line prefer-rest-params
  browser().dataLayer?.push(arguments);
}

export function startAnalytics() {
  const target = browser();
  if (target.dataLayer) return;
  // Google's automatic form events read the browser URL even with page_location set.
  if (location.search || location.hash) {
    originalAddress = location.href;
    history.replaceState(history.state, "", location.pathname);
  }
  target.dataLayer = [];
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: "",
    page_title: "Follicare Dermatology",
  });
  loadScript("https://www.googletagmanager.com/gtag/js?id=" + measurementId);
}

export function startPixel() {
  const target = browser();
  // Pixel reads the browser address and referrer independently of event parameters.
  if (target.fbq || location.search || location.hash) return;
  if (document.referrer) {
    const referrer = new URL(document.referrer);
    if (referrer.pathname !== "/" || referrer.search || referrer.hash) return;
  }

  const pixel: Pixel = Object.assign(
    (...args: unknown[]) => {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    },
    { queue: [] as unknown[][], loaded: true, version: "2.0" },
  );
  target.fbq = target._fbq = pixel;
  pixel("set", "autoConfig", false, pixelId);
  pixel("init", pixelId);
  pixel("trackSingle", pixelId, "PageView");
  loadScript("https://connect.facebook.net/en_US/fbevents.js");
}

function pushEvent({ event, ...params }: AnalyticsEvent) {
  gtag("event", event, params);
}

type AnalyticsEvent =
  | { event: "section_view"; section_id: string }
  | { event: "gallery_open"; photo_position: number }
  | { event: "gallery_navigate"; direction: "previous" | "next" }
  | { event: "faq_open"; question_position: number };

export function trackSectionView(sectionId: string) {
  pushEvent({ event: "section_view", section_id: sectionId });
}

export function trackGalleryOpen(photoPosition: number) {
  pushEvent({ event: "gallery_open", photo_position: photoPosition });
}

export function trackGalleryNavigate(direction: "previous" | "next") {
  pushEvent({ event: "gallery_navigate", direction });
}

export function trackFaqOpen(questionPosition: number) {
  pushEvent({ event: "faq_open", question_position: questionPosition });
}
