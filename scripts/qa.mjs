import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import puppeteer from "puppeteer-core";

const root = process.cwd();
const screenshotDir = join(root, ".tools", "qa-shots");
const chrome = process.env.CHROME_PATH ?? "C:\\Users\\l\\AppData\\Local\\ms-playwright\\chromium-1248\\chrome-win64\\chrome.exe";
const baseUrl = process.env.QA_URL ?? "http://localhost:3000/";
const popupKey = "follicare-appointment-popup-shown";

await mkdir(screenshotDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  userDataDir: join(root, ".tools", "qa-browser-profile"),
  args: ["--no-sandbox", "--disable-gpu", `--disk-cache-dir=${join(root, ".tools", "qa-browser-cache")}`],
});

try {
  const page = await browser.newPage();
  await page.evaluateOnNewDocument((key) => window.sessionStorage.setItem(key, "true"), popupKey);
  await page.goto(`${baseUrl}?utm_source=qa&utm_campaign=frontend&utm_content=review`, { waitUntil: "networkidle2" });
  await page.waitForFunction(() => [...document.querySelectorAll(".hero-word")].every((word) => getComputedStyle(word).opacity === "1"));

  const nav = await page.$$eval(".header-nav a", (links) => links.map((link) => ({ label: link.textContent?.trim(), target: link.getAttribute("href"), exists: link.getAttribute("href")?.startsWith("#") ? Boolean(document.querySelector(link.getAttribute("href"))) : Boolean(link.href) })));
  assert.deepEqual(nav, [
    { label: "Our Services", target: "#care", exists: true },
    { label: "Gallery", target: "https://www.follicaredermatology.com/gallery", exists: true },
    { label: "About Us", target: "#doctor", exists: true },
    { label: "FAQs", target: "#faq", exists: true },
  ]);

  const footerNav = await page.$$eval(".footer-nav a", (links) => links.map((link) => ({ label: link.textContent?.trim(), target: link.getAttribute("href") })));
  assert.deepEqual(footerNav, nav.map(({ label, target }) => ({ label, target })));

  const responsiveViewports = [[320, 568], [360, 800], [390, 844], [430, 932], [768, 1024], [820, 1180], [1024, 768], [1280, 800], [1440, 900], [1920, 1080], [2560, 1440], [3440, 1440]];
  for (const [width, height] of responsiveViewports) {
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    const layout = await page.evaluate(() => {
      const header = document.querySelector(".header-cta").getBoundingClientRect();
      const bottom = document.querySelector(".mobile-actions").getBoundingClientRect();
      const section = document.querySelector(".care-section .container").getBoundingClientRect();
      const track = document.querySelector(".treatment-track").getBoundingClientRect();
      const leftIcon = document.querySelector(".treatment-arrow:first-child svg").getBoundingClientRect();
      const rightIcon = document.querySelector(".treatment-arrow:last-child svg").getBoundingClientRect();
      const portrait = document.querySelector(".doctor-portrait").getBoundingClientRect();
      const backdrop = getComputedStyle(document.querySelector(".doctor-portrait"), "::before");
      const dots = getComputedStyle(document.querySelector(".doctor-portrait"), "::after");
      const backdropRight = portrait.right - Number.parseFloat(backdrop.right);
      const dotsRight = portrait.right - Number.parseFloat(dots.right);
      const dotsLeft = dotsRight - Number.parseFloat(dots.width);
      const viewport = document.documentElement.clientWidth;
      return {
        viewport,
        scrollWidth: document.documentElement.scrollWidth,
        headerRight: header.right,
        headerHeight: header.height,
        heroPhotoWidth: document.querySelector(".hero-photo-frame").getBoundingClientRect().width,
        bottomRight: bottom.right,
        bottomVisible: getComputedStyle(document.querySelector(".mobile-actions")).display !== "none",
        heroAlign: getComputedStyle(document.querySelector(".hero-copy")).textAlign,
        sectionLeft: section.left,
        sectionRight: section.right,
        trackLeft: track.left,
        trackRight: track.right,
        leftIconRight: leftIcon.right,
        rightIconLeft: rightIcon.left,
        backdropRight,
        dotsLeft,
        dotsRight,
      };
    });
    assert.ok(layout.scrollWidth <= layout.viewport + 1, `horizontal overflow at ${width}px: ${JSON.stringify(layout)}`);
    assert.ok(layout.headerRight <= layout.viewport + 1, `header CTA clipped at ${width}px`);
    assert.ok(layout.headerHeight >= 48, `header CTA is under 48px at ${width}px`);
    if (width >= 2200) assert.ok(layout.heroPhotoWidth >= 750, `ultrawide hero image is too small at ${width}px`);
    assert.equal(layout.bottomVisible, width < 700, `mobile action bar visibility at ${width}px`);
    if (width < 700) assert.equal(layout.heroAlign, "center", `phone hero copy should be centered at ${width}px`);
    if (layout.bottomVisible) assert.ok(layout.bottomRight <= layout.viewport + 1, `bottom actions clipped at ${width}px`);
    assert.ok(Math.abs(layout.trackLeft - layout.sectionLeft) <= 1 && Math.abs(layout.trackRight - layout.sectionRight) <= 1, `carousel should fill both section margins at ${width}px`);
    assert.ok(layout.leftIconRight <= layout.trackLeft + 1 && layout.rightIconLeft >= layout.trackRight - 1, `chevrons should sit outside the carousel margins at ${width}px`);
    assert.ok(layout.dotsLeft < layout.backdropRight - 4 && layout.dotsRight > layout.backdropRight + 4, `doctor dot grid should straddle the tan backdrop at ${width}px`);
    assert.ok(layout.dotsRight <= layout.viewport + 1, `doctor dot grid should remain in the viewport at ${width}px`);
    if (width === 390 || width === 1440) {
      await page.screenshot({ path: join(screenshotDir, `${width}.png`) });
    }
  }

  await page.setViewport({ width: 1397, height: 734, deviceScaleFactor: 1.25 });
  const gutters = await page.evaluate(() => {
    const header = document.querySelector(".header-inner").getBoundingClientRect();
    const hero = document.querySelector(".hero-grid").getBoundingClientRect();
    return {
      scrollX: window.scrollX,
      viewport: window.innerWidth,
      headerLeft: header.left,
      headerRight: window.innerWidth - header.right,
      heroLeft: hero.left,
      heroRight: window.innerWidth - hero.right,
    };
  });
  assert.equal(gutters.scrollX, 0, `page shifted horizontally at capture size: ${JSON.stringify(gutters)}`);
  assert.ok(Math.abs(gutters.headerLeft - gutters.headerRight) <= 1, `header gutters differ: ${JSON.stringify(gutters)}`);
  assert.ok(Math.abs(gutters.heroLeft - gutters.heroRight) <= 1, `hero gutters differ: ${JSON.stringify(gutters)}`);
  assert.ok(Math.abs(gutters.headerLeft - gutters.heroLeft) <= 1, `header and hero edges differ: ${JSON.stringify(gutters)}`);
  await page.screenshot({ path: join(screenshotDir, "1397-dpr125.png") });

  for (const { width, height } of [{ width: 1440, height: 900 }, { width: 1525, height: 732 }, { width: 1280, height: 650 }]) {
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    const hero = await page.evaluate(() => {
      const section = document.querySelector(".hero").getBoundingClientRect();
      const photo = document.querySelector(".hero-photo-frame").getBoundingClientRect();
      return { sectionBottom: section.bottom, photoTop: photo.top, photoBottom: photo.bottom };
    });
    assert.ok(hero.sectionBottom <= height + 1, `hero extends below ${width}x${height} viewport: ${JSON.stringify(hero)}`);
    assert.ok(hero.photoTop > 92 && hero.photoBottom < hero.sectionBottom, `hero image lacks vertical breathing room at ${width}x${height}: ${JSON.stringify(hero)}`);
    if (width === 1525) await page.screenshot({ path: join(screenshotDir, "1525-732.png") });
  }

  await page.setViewport({ width: 320, height: 568, deviceScaleFactor: 1 });
  await page.click(".header-cta");
  await page.waitForSelector("dialog[open]");
  const narrowSheet = await page.evaluate(() => {
    const dialog = document.querySelector("dialog").getBoundingClientRect();
    const close = document.querySelector(".dialog-close").getBoundingClientRect();
    return { dialogLeft: dialog.left, dialogRight: dialog.right, dialogBottom: dialog.bottom, dialogHeight: dialog.height, closeRight: close.right, closeTop: close.top, viewportWidth: innerWidth, viewportHeight: innerHeight, computedLeft: getComputedStyle(document.querySelector("dialog")).left, computedWidth: getComputedStyle(document.querySelector("dialog")).width };
  });
  assert.ok(narrowSheet.dialogBottom >= narrowSheet.viewportHeight - 1 && narrowSheet.dialogHeight < narrowSheet.viewportHeight, "320px phone must show a scrollable bottom sheet");
  assert.ok(narrowSheet.closeRight <= narrowSheet.viewportWidth && narrowSheet.closeTop >= 0, `320px sheet close control must remain visible: ${JSON.stringify(narrowSheet)}`);
  await page.click(".dialog-close");
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.click(".mobile-actions button");
  await page.waitForSelector("dialog[open]");
  const sheet = await page.evaluate(() => {
    const rect = document.querySelector("dialog").getBoundingClientRect();
    return { bottom: rect.bottom, height: rect.height, viewport: window.innerHeight };
  });
  assert.ok(sheet.bottom >= sheet.viewport - 1 && sheet.height < sheet.viewport, "mobile dialog should be a scrollable bottom sheet");
  await page.screenshot({ path: join(screenshotDir, "390-sheet.png") });
  await page.click(".dialog-close");
  await page.waitForSelector("dialog[open]", { hidden: true });
  assert.equal(await page.$(".mobile-actions a"), null, "phone booking bar should not contain WhatsApp");
  await page.click(".mobile-actions-close");
  await page.waitForSelector(".mobile-actions", { hidden: true });
  await page.screenshot({ path: join(screenshotDir, "390-dismissed.png") });
  await page.reload({ waitUntil: "networkidle2" });
  assert.equal(await page.$(".mobile-actions"), null, "dismissed phone booking bar should stay closed after reload");

  const form = 'form[data-placement="embedded"]';
  let submittedPayload;
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/appointments") {
      submittedPayload = JSON.parse(request.postData());
      return request.respond({ status: 200, contentType: "application/json", body: '{"message":"Enquiry received."}' });
    }
    return request.continue();
  });
  await page.click(`${form} button[type="submit"]`);
  const errorCount = await page.$$eval(`${form} [aria-invalid="true"]`, (items) => items.length);
  assert.equal(errorCount, 5, "empty submit should mark five required fields");
  await page.type(`${form} [data-field="fullName"]`, "Asha Sen");
  await page.type(`${form} [data-field="phone"]`, "+91 98765 43210");
  await page.select(`${form} [data-field="concern"]`, "Skin concern");
  await page.select(`${form} [data-field="preferredTime"]`, "11:00 am - 2:00 pm");
  await page.click(`${form} [data-field="consent"]`);
  await page.click(`${form} button[type="submit"]`);
  await page.waitForFunction((selector) => document.querySelector(selector)?.querySelector(".form-status")?.textContent?.includes("Thank you."), {}, form);
  const formState = await page.$eval(form, (node) => ({
    status: node.querySelector(".form-status").textContent,
    phone: node.querySelector('[name="phone"]')?.value ?? node.querySelector('[data-field="phone"]')?.value,
    source: node.querySelector('[name="utm_source"]').value,
    time: node.querySelector('[name="submission_time"]').value,
  }));
  assert.match(formState.status, /Thank you\. The clinic will call you soon\./);
  assert.equal(formState.phone, "9876543210");
  assert.equal(formState.source, "qa");
  assert.match(formState.time, /^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2} (AM|PM) IST$/, "valid enquiry should record Kolkata time");
  assert.equal(submittedPayload.submission_time, formState.time);
  assert.equal(submittedPayload.preferredTime, "11:00 am - 2:00 pm");
  assert.equal(submittedPayload.phone, "9876543210");
  assert.equal(submittedPayload.utm_source, "qa");

  const scrollPage = await browser.newPage();
  await scrollPage.setViewport({ width: 1440, height: 900 });
  await scrollPage.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await scrollPage.evaluate(() => window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * 0.35));
  await scrollPage.waitForSelector("dialog[open]", { timeout: 5500 });
  await scrollPage.click(".dialog-close");
  await new Promise((resolve) => setTimeout(resolve, 4200));
  assert.equal(await scrollPage.$("dialog[open]"), null, "dismissed automatic dialog must not reopen");
  await scrollPage.click(".edge-cta");
  await scrollPage.waitForSelector("dialog[open]");
  await scrollPage.close();

  const timerPage = await browser.newPage();
  await timerPage.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await timerPage.waitForSelector("dialog[open]", { timeout: 5500 });
  await timerPage.close();

  const motionPage = await browser.newPage();
  await motionPage.setViewport({ width: 1440, height: 900 });
  await motionPage.evaluateOnNewDocument((key) => window.sessionStorage.setItem(key, "true"), popupKey);
  await motionPage.goto(baseUrl, { waitUntil: "networkidle2" });
  assert.equal(await motionPage.$eval(".booking-map iframe", (map) => map.loading), "lazy", "offscreen map should remain lazy");
  await motionPage.waitForFunction(() => [".clinic-photo", ".booking-map", ".booking-card"].every((selector) => getComputedStyle(document.querySelector(selector)).opacity === "0"));
  const mediaEntrance = await motionPage.evaluate(() => [".clinic-photo", ".booking-map", ".booking-card"].map((selector) => {
    const element = document.querySelector(selector);
    const style = getComputedStyle(element);
    const matrix = new DOMMatrixReadOnly(style.transform);
    return { variant: element.dataset.scrollReveal, pending: element.classList.contains("reveal-pending"), opacity: style.opacity, x: matrix.m41, y: matrix.m42 };
  }));
  assert.deepEqual(mediaEntrance, Array(3).fill({ variant: "rise", pending: true, opacity: "0", x: 0, y: 38 }), "clinic image, map, and booking form should start with the same bottom-up reveal");
  assert.equal(await motionPage.$$eval(".hero-heading-line", (lines) => lines.length), 2, "hero heading should retain its two phrases");
  assert.equal(await motionPage.$$eval(".hero-word", (words) => words.length), 8, "hero headline should build word by word");
  assert.equal(await motionPage.$eval(".hero-word", (word) => getComputedStyle(word).animationName), "hero-word-reveal", "normal motion should reveal each word");
  const heroLayers = await motionPage.evaluate(() => ({
    panel: getComputedStyle(document.querySelector(".hero-panel")).animationName,
    people: getComputedStyle(document.querySelector(".hero-people")).animationName,
    clip: getComputedStyle(document.querySelector(".hero-people-window")).clipPath,
  }));
  assert.equal(heroLayers.panel, "none", "hero background must remain static");
  assert.equal(heroLayers.people, "hero-people-settle", "doctor and patient should slide into place");
  assert.equal(heroLayers.clip, "inset(0px 4.55% 1.45% 0px round 0px 0px 6.1% / 0px 0px 7%)", "foreground should follow the panel's right, bottom, and rounded corner");
  await motionPage.$eval(".hero-people", (people) => Promise.all(people.getAnimations().map((animation) => animation.finished)));
  for (const [width, height] of [[1440, 900], [1440, 700], [1280, 800], [390, 844]]) {
    await motionPage.setViewport({ width, height });
    const rects = await motionPage.evaluate(() => [".hero-photo-frame", ".hero-panel", ".hero-people"].map((selector) => {
      const box = document.querySelector(selector).getBoundingClientRect();
      return [box.x, box.y, box.width, box.height].map((value) => Math.round(value));
    }));
    assert.deepEqual(rects[1], rects[0], `hero panel should fill the frame at ${width}x${height}`);
    assert.deepEqual(rects[2], rects[0], `hero people should align exactly with the panel at ${width}x${height}`);
    assert.ok(Math.abs(rects[0][2] / rects[0][3] - 1341 / 1173) < 0.01, `hero frame should keep the artwork ratio at ${width}x${height}`);
  }
  await motionPage.setViewport({ width: 1440, height: 900 });
  const heroPeopleStart = await motionPage.$eval(".hero-people", (people) => {
    const animation = people.getAnimations()[0];
    animation.pause();
    const sample = (time) => {
      animation.currentTime = time;
      const matrix = new DOMMatrixReadOnly(getComputedStyle(people).transform);
      return [Math.round(matrix.m41), Math.round(matrix.m42)];
    };
    const result = { start: sample(100), end: sample(1300), height: Math.round(people.offsetHeight * 0.1) };
    animation.finish();
    return result;
  });
  assert.equal(heroPeopleStart.start[0], 0, "people should move straight upward without sideways travel");
  assert.ok(Math.abs(heroPeopleStart.start[1] - heroPeopleStart.height) <= 1, "people should start 10% of their height below (about 90% visible)");
  assert.deepEqual(heroPeopleStart.end, [0, 0], "people should settle with no sideways offset");
  const heroTiming = await motionPage.evaluate(() => ({
    pill: getComputedStyle(document.querySelector(".hero-eyebrow")).animationDelay,
    firstWord: getComputedStyle(document.querySelector(".hero-word")).animationDelay,
    lastWord: getComputedStyle(document.querySelector(".hero-heading-line:last-child .hero-word:last-child")).animationDelay,
    button: getComputedStyle(document.querySelector(".hero-cta")).animationDelay,
    lede: getComputedStyle(document.querySelector(".hero-lede")).animationDelay,
  }));
  assert.deepEqual(heroTiming, { pill: "0.1s", firstWord: "0.2s", lastWord: "1.18s", button: "0.28s", lede: "1.32s" }, "hero timing should follow the supplied sequence");
  const pillFade = await motionPage.$eval(".hero-eyebrow", (pill) => {
    const animation = pill.getAnimations()[0];
    animation.pause();
    const sample = (time) => {
      animation.currentTime = time;
      const style = getComputedStyle(pill);
      return { opacity: style.opacity, transform: style.transform };
    };
    const result = { name: getComputedStyle(pill).animationName, start: sample(100), end: sample(820) };
    animation.finish();
    return result;
  });
  assert.deepEqual(pillFade, { name: "hero-fade", start: { opacity: "0", transform: "none" }, end: { opacity: "1", transform: "none" } }, "patient-count pill should fade in without moving");
  assert.equal(await motionPage.$eval(".doctor-portrait", (portrait) => portrait.dataset.scrollReveal), "portrait", "doctor should have a distinct entrance");
  const faqEntrance = await motionPage.evaluate(() => ({
    listOpacity: getComputedStyle(document.querySelector(".faq-list")).opacity,
    items: [...document.querySelectorAll(".faq-item")].slice(0, 3).map((item) => {
      const style = getComputedStyle(item);
      const matrix = new DOMMatrixReadOnly(style.transform);
      return { opacity: style.opacity, x: matrix.m41, y: matrix.m42, delay: style.transitionDelay };
    }),
  }));
  assert.equal(faqEntrance.listOpacity, "1", "FAQ group should remain in place while questions reveal individually");
  assert.deepEqual(faqEntrance.items, [0, 1, 2].map((index) => ({ opacity: "0", x: 0, y: 42, delay: `${index * 0.11}s` })), "FAQ questions should stagger upward without sliding from the right");
  const cardEntrance = await motionPage.evaluate(() => ({
    carouselTransition: getComputedStyle(document.querySelector(".treatment-carousel")).transition,
    cardTransform: getComputedStyle(document.querySelector(".treatment-card")).transform,
    cardOpacity: getComputedStyle(document.querySelector(".treatment-card")).opacity,
  }));
  assert.ok(cardEntrance.carouselTransition.includes("opacity 0.9s"), "concern carousel should fade in as one group");
  assert.equal(cardEntrance.cardTransform, "none", "concern cards should not rise, tilt, or scale into view");
  assert.equal(cardEntrance.cardOpacity, "1", "concern cards should not fade in separately");
  const ledeStarts = await motionPage.evaluate(() => [".doctor-copy", ".clinic-copy", ".faq-intro"].map((selector) => {
    const element = document.querySelector(selector);
    const style = getComputedStyle(element);
    return { pending: element.classList.contains("reveal-pending"), opacity: style.opacity, lift: new DOMMatrixReadOnly(style.transform).m42 };
  }));
  assert.deepEqual(ledeStarts, Array(3).fill({ pending: true, opacity: "0", lift: 34 }), "doctor, clinic, and FAQ copy should start with the hero lede's 34px fade-and-lift");
  await motionPage.waitForFunction(() => document.querySelector(".care-heading")?.classList.contains("reveal-pending"));
  await motionPage.$eval(".care-heading", (heading) => heading.scrollIntoView({ block: "center" }));
  await motionPage.waitForFunction(() => document.querySelector(".care-heading")?.classList.contains("is-revealed"));
  await motionPage.waitForFunction(() => getComputedStyle(document.querySelector(".care-heading")).opacity === "1");
  assert.equal(await motionPage.$eval(".care-heading", (heading) => heading.dataset.scrollReveal), "lede", "services intro should use the hero lede's fade-and-lift entrance");
  assert.equal(await motionPage.$eval(".care-heading", (heading) => getComputedStyle(heading).transitionDuration), "0.72s", "services intro should match the hero lede timing");
  await motionPage.$eval(".treatment-track", (track) => track.scrollIntoView({ block: "center" }));
  const carouselStart = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft);
  await motionPage.waitForFunction((start) => document.querySelector(".treatment-track").scrollLeft > start + 5, {}, carouselStart);
  const marqueeStart = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft);
  await new Promise((resolve) => setTimeout(resolve, 500));
  const marqueeDistance = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft) - marqueeStart;
  assert.ok(marqueeDistance > 25, `service cards should visibly marquee from right to left (moved ${marqueeDistance}px in 500ms)`);
  const carouselLoop = await motionPage.$eval(".treatment-track", (track) => {
    const cards = track.querySelectorAll(".treatment-card");
    const groupWidth = cards[12].offsetLeft - cards[0].offsetLeft;
    return { count: cards.length, groupWidth, scrollLeft: track.scrollLeft, accessible: [...cards].filter((card) => !card.hasAttribute("aria-hidden")).length };
  });
  assert.equal(carouselLoop.count, 36, "the twelve service cards should repeat three times for a seamless loop");
  assert.equal(carouselLoop.accessible, 12, "repeated cards should not duplicate keyboard and screen-reader stops");
  assert.ok(carouselLoop.scrollLeft >= carouselLoop.groupWidth && carouselLoop.scrollLeft < carouselLoop.groupWidth * 2, "carousel should stay in its seamless middle range");
  const arrowPresentation = await motionPage.$$eval(".treatment-arrow", (arrows) => arrows.map((arrow) => {
    const style = getComputedStyle(arrow);
    const rect = arrow.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return { background: style.backgroundColor, shadow: style.boxShadow, clickable: !!hit?.closest(".treatment-arrow") };
  }));
  assert.deepEqual(arrowPresentation, Array(2).fill({ background: "rgba(0, 0, 0, 0)", shadow: "none", clickable: true }), "both plain chevrons should remain unobstructed");
  for (const direction of ["right", "left"]) {
    const beforeArrow = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft);
    await motionPage.click(`.treatment-arrow:${direction === "right" ? "last" : "first"}-child`);
    await new Promise((resolve) => setTimeout(resolve, 650));
    const afterArrow = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft);
    assert.ok(direction === "right" ? afterArrow > beforeArrow + 100 : afterArrow < beforeArrow - 100, `${direction} arrow should scroll one card`);
    await new Promise((resolve) => setTimeout(resolve, 300));
    const resumeStart = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft);
    await new Promise((resolve) => setTimeout(resolve, 450));
    const resumedDistance = await motionPage.$eval(".treatment-track", (track) => track.scrollLeft) - resumeStart;
    assert.ok(resumedDistance > 20, `marquee should resume after the ${direction} arrow while the arrow keeps focus and hover`);
  }
  await motionPage.$eval(".treatment-track", (track) => {
    const cards = track.querySelectorAll(".treatment-card");
    track.scrollLeft = (cards[12].offsetLeft - cards[0].offsetLeft) * 2 - 2;
  });
  await motionPage.waitForFunction(() => {
    const track = document.querySelector(".treatment-track");
    const cards = track.querySelectorAll(".treatment-card");
    const groupWidth = cards[12].offsetLeft - cards[0].offsetLeft;
    return track.scrollLeft < groupWidth * 1.1;
  });
  await motionPage.setViewport({ width: 792, height: 900 });
  await motionPage.$eval(".treatment-track", (track) => track.scrollIntoView({ block: "center" }));
  await motionPage.waitForFunction(() => {
    const rect = document.querySelector(".treatment-track").getBoundingClientRect();
    return Math.abs((rect.top + rect.bottom) / 2 - window.innerHeight / 2) < 4;
  });
  const tabletArrow = await motionPage.$eval(".treatment-arrow:last-child", (arrow) => {
    const rect = arrow.getBoundingClientRect();
    const booking = document.querySelector(".edge-cta").getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return { clickable: !!hit?.closest(".treatment-arrow"), separated: booking.bottom <= rect.top };
  });
  assert.deepEqual(tabletArrow, { clickable: true, separated: true }, "tablet right arrow should remain outside the cards and below the booking tab");
  await motionPage.setViewport({ width: 1440, height: 900 });
  for (const selector of [".doctor-copy", ".clinic-copy", ".faq-intro"]) {
    const entrance = await motionPage.$eval(selector, (element) => ({
      variant: element.dataset.scrollReveal,
      duration: getComputedStyle(element).transitionDuration,
      delay: getComputedStyle(element).transitionDelay,
    }));
    assert.equal(entrance.variant, "lede", `${selector} should use the hero lede reveal`);
    assert.equal(entrance.duration, "0.72s", `${selector} should match the hero lede duration`);
    assert.ok(entrance.delay.split(", ").every((delay) => delay === "0s"), `${selector} should not add a delay`);
    await motionPage.$eval(selector, (element) => element.scrollIntoView({ block: "center" }));
    await motionPage.waitForFunction((target) => document.querySelector(target)?.classList.contains("is-revealed"), {}, selector);
    await motionPage.waitForFunction((target) => getComputedStyle(document.querySelector(target)).opacity === "1", {}, selector);
  }
  await motionPage.$eval(".clinic-photo", (photo) => photo.scrollIntoView({ block: "center" }));
  await motionPage.waitForFunction(() => document.querySelector(".clinic-photo")?.classList.contains("is-revealed"));
  await motionPage.waitForFunction(() => getComputedStyle(document.querySelector(".clinic-photo")).opacity === "1");
  await motionPage.waitForFunction(() => new DOMMatrixReadOnly(getComputedStyle(document.querySelector(".clinic-photo")).transform).m42 === 0);
  await motionPage.waitForFunction(() => document.querySelector(".faq-list")?.classList.contains("reveal-pending"));
  await motionPage.$eval(".faq-list", (list) => list.scrollIntoView({ block: "center" }));
  await motionPage.waitForFunction(() => document.querySelector(".faq-list")?.classList.contains("is-revealed"));
  await motionPage.waitForFunction(() => [...document.querySelectorAll(".faq-item")].every((item) => getComputedStyle(item).opacity === "1"));
  await motionPage.waitForFunction(() => document.querySelector(".booking-map iframe")?.loading === "eager");
  await motionPage.$eval(".booking-map", (map) => map.scrollIntoView({ block: "center" }));
  await motionPage.waitForFunction(() => document.querySelector(".booking-map")?.classList.contains("is-revealed"));
  await motionPage.waitForFunction(() => getComputedStyle(document.querySelector(".booking-map")).opacity === "1");
  await motionPage.waitForFunction(() => document.querySelector(".booking-card")?.classList.contains("is-revealed"));
  await motionPage.waitForFunction(() => getComputedStyle(document.querySelector(".booking-card")).opacity === "1");
  await motionPage.close();

  const mobileMapPage = await browser.newPage();
  await mobileMapPage.setViewport({ width: 390, height: 844 });
  await mobileMapPage.evaluateOnNewDocument((key) => window.sessionStorage.setItem(key, "true"), popupKey);
  await mobileMapPage.goto(baseUrl, { waitUntil: "networkidle2" });
  assert.equal(await mobileMapPage.$eval(".hero-eyebrow", (pill) => getComputedStyle(pill).animationName), "hero-fade", "phone hero pill should use the same fade-in");
  assert.equal(await mobileMapPage.$eval(".booking-map iframe", (map) => map.loading), "lazy", "offscreen mobile map should remain lazy");
  await mobileMapPage.$eval(".faq-list", (list) => list.scrollIntoView({ block: "center" }));
  await mobileMapPage.waitForFunction(() => document.querySelector(".booking-map iframe")?.loading === "eager");
  await mobileMapPage.$eval(".booking-card", (card) => card.scrollIntoView({ block: "center" }));
  await mobileMapPage.waitForFunction(() => document.querySelector(".booking-card")?.classList.contains("is-revealed"));
  await mobileMapPage.waitForFunction(() => getComputedStyle(document.querySelector(".booking-card")).opacity === "1");
  await mobileMapPage.close();

  const reducedMotionPage = await browser.newPage();
  await reducedMotionPage.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await reducedMotionPage.evaluateOnNewDocument((key) => window.sessionStorage.setItem(key, "true"), popupKey);
  await reducedMotionPage.goto(baseUrl, { waitUntil: "networkidle2" });
  const reducedMotion = await reducedMotionPage.evaluate(() => ({
    pillAnimation: getComputedStyle(document.querySelector(".hero-eyebrow")).animationName,
    heroAnimation: getComputedStyle(document.querySelector(".hero-word")).animationName,
    peopleAnimation: getComputedStyle(document.querySelector(".hero-people")).animationName,
    faqPending: document.querySelector(".faq-list").classList.contains("reveal-pending"),
    faqOpacity: getComputedStyle(document.querySelector(".faq-list")).opacity,
  }));
  assert.equal(reducedMotion.pillAnimation, "none", "reduced motion should disable the pill fade-in");
  assert.equal(reducedMotion.heroAnimation, "none", "reduced motion should disable the hero entrance");
  assert.equal(reducedMotion.peopleAnimation, "none", "reduced motion should disable the people slide");
  assert.equal(reducedMotion.faqPending, false, "reduced motion should not hide offscreen content");
  assert.equal(reducedMotion.faqOpacity, "1", "reduced motion should leave content visible");
  await reducedMotionPage.$eval(".treatment-track", (track) => track.scrollIntoView({ block: "center" }));
  const reducedCarouselStart = await reducedMotionPage.$eval(".treatment-track", (track) => track.scrollLeft);
  await new Promise((resolve) => setTimeout(resolve, 350));
  assert.equal(await reducedMotionPage.$eval(".treatment-track", (track) => track.scrollLeft), reducedCarouselStart, "reduced motion should stop automatic carousel movement");
  await reducedMotionPage.close();

  const noScriptPage = await browser.newPage();
  await noScriptPage.setJavaScriptEnabled(false);
  await noScriptPage.goto(baseUrl, { waitUntil: "domcontentloaded" });
  assert.equal(await noScriptPage.$eval(".faq-list", (list) => getComputedStyle(list).opacity), "1", "content should stay visible without JavaScript");
  await noScriptPage.close();

  console.log("QA passed: navbar targets, twelve phone/tablet/desktop/ultrawide viewports, centered phone hero, 48px header CTA, dismissible booking bar, matching-capture gutters, three desktop viewport heights, 320px and 390px mobile sheets, validation, attribution preview, scroll trigger, timer, once-per-visit dismissal, hero word sequence and scroll reveals, early map loading on phone and desktop, reduced motion, and no-script visibility.");
  console.log(`Matching-capture gutters: ${gutters.heroLeft}px left, ${gutters.heroRight}px right; horizontal scroll ${gutters.scrollX}px.`);
  console.log(`Screenshots: ${screenshotDir}`);
} finally {
  await browser.close();
}
