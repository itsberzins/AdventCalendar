/* ============================================================
   OUR DECEMBER COUNTDOWN
   ------------------------------------------------------------
   Everything you need to personalise the calendar is in this file.
   1. Change CONFIG below.
   2. Replace the sample text in `days`.
   3. Put your photos in assets/images/ and your audio in assets/audio/.
   ============================================================ */

const CONFIG = {
  year: 2026,
  totalDays: 24,
  name: "Em",

  // false = doors unlock one day at a time in December.
  // true  = every door is open immediately (use this for testing).
  unlockAll: false,

  // Shows a small "Reset calendar" button in the footer.
  showReset: false,

  // Adds a "TEST VERSION" badge in the header.
  testMode: false,

  // Change this if you reuse the calendar in another year.
  storageKey: "advent-calendar-2026",
};

/* ------------------------------------------------------------
   DAILY CONTENT
   ------------------------------------------------------------
   Each day can be one of these types:

   type: "text"     -> title + text
   type: "photo"    -> image + text + optional caption
   type: "audio"    -> audio + text + optional caption
   type: "link"     -> text + a button that opens a link
   type: "voucher"  -> a little voucher card
   type: "list"     -> a list of short lines

   The sample text is intentionally generic. Replace the sentences
   in [square brackets] with your own words before you send it.
   ------------------------------------------------------------ */

const days = {
  /* Quick map:
     1 photo · 2 link · 3 audio · 4 text · 5 voucher · 6 photo
     7 list · 8 text · 9 link · 10 photo · 11 voucher · 12 text
     13 link · 14 photo · 15 link · 16 voucher · 17 text · 18 link
     19 photo · 20 list · 21 link · 22 photo · 23 text · 24 voucher
  */
  
  1: {
    type: "photo",
    title: "Our First Picture Together", //pink, the one in tiktok
    image: "assets/images/day-01.JPG",
    alt: "The First Picture Of Us Together",
    text: "Our first picture together. I find it so lovely, you just look beautiful, I randomly show the middle finger, yea it’s just iconic. Who knew it would turn out so great... Lovely",
  },
  2: {
    type: "link",
    title: "A Song That Makes Me Think Of You",
    text: "This is the first long conversation I remember us having. Yeah this song was so good before, but then everytime I was listening to it it reminded me of you and it made it even more beautiful.",
    link: "https://open.spotify.com/track/6Rz9To4o1UlycFUIhj3WwK?si=fbx4FnqNRkeOC1U08o2Onw&utm_source=copy-link",
    linkLabel: "Listen to it",
  },
  3: {
    type: "audio",
    title: "Bap Bap",
    audio: "assets/audio/bapbap.mp3",
    text: "Yea this is so random, I dont even know which one of us started it and how it even started but I absolutely love it baby, its very cute and sweet. Bap bappp babbyyy",
  },
  4: {
    type: "text",
    title: "An open letter",
    text: "Dear Em,\n\nI am so so glad I met you! You are the greatest blessing I could have ever asked for! I promise to be by your side through everything. Through the ups and downs. Through the storms and sunshines. Through the easy days and especially through the hard ones. I will always choose you. You are the only one that I think about and I truly believe that you are my person!\n\nMy Christmas miracle. My wish into a shooting star. My most precious and amazing blessing! I love you baby!\n\nAlways yours,\nMangolds <3",
  },
  5: {
    type: "voucher",
    title: "Stay Over Ticket",
    text: "Today, at my place",
    voucherTitle: "Stay the night",
    voucherDetails: "Movies, snacks, whatever you want.",
    voucherCode: "DATE-NIGHT",
  },
  6: {
    type: "photo",
    title: "My Favorite Funny Picture", // tongue outtt
    image: "assets/images/day-06.JPG",
    alt: "Fave funny pic",
    text: "This is such a cutee picture. When you sent me all the pictures of yourself for me to make my lockscreen, I knew I wanted this one to be in the center, you look so adorable baby, I love it so muchh!",
  },
  7: {
    type: "list",
    title: "A Few Random Things I Love About You",
    text: "A short list for a long day.",
    items: [
      "The way you look so good without even trying",
      "How you always check up on me",
      "The face and lil you make when you eat smth you like",
      "How much you care about the little things, for example if my mood switches just a little bit",
      "How you can sometimes be posessive. Like yes baby I'm yours show me that and show that to everrryyooonnneee",
      "The fact that you love different modes of transports so much, it's so cool, when u tell me all about them what u know I just love to listen",
    ],
  },
  8: {
    type: "text",
    title: "Something I Never Told You",
    text: "Honestly, when we had our first kiss I thought you reallyy hated it and wouldn't want to keep talkin to me bahahah, yeah I know very random but I know you love random soo yess",
  },
  9: {
    type: "link",
    title: "The First Video I Sent You",
    text: "It's so funny yeah just wow, the fact that u remember that I sent you something like this to this day is soo cutee <3",
    link: "https://vm.tiktok.com/ZN8H725Kb/",
    linkLabel: "Watch it",
  },
  10: {
    type: "photo",
    title: "A Photo I Would Frame", // in the hat cool photo
    image: "assets/images/day-10.JPG",
    alt: "A photo worth framing",
    text: "Just wow, I look at this photo every dayyy you are just such a beautiful, gorgeous queen and yeah you just stun me everytime I look at you baby",
  },
  11: {
    type: "voucher",
    title: "A Little Favour",
    text: "No expiry date. Use it whenever you need me.",
    voucherTitle: "One favour, no questions asked",
    voucherDetails: "Carry you, carr your bag, a little snack, or a quiet hour where I handle everything.",
    voucherCode: "ONE-FAVOUR",
  },
  12: {
    type: "text",
    title: "A Reminder For a Hard Day",
    text: "Em,\n\nI don't know what kind of day you're having when you open this. Could be a good one. Could be one of those where everything feels louder than it should.\n\nEither way, this part doesn't change: you're not behind. You're not too much. And you're not failing — you're just one person doing a lot at once.\n\nYou never had to have it all together with me.\n\nSo if today's heavy, tell me and I'll carry some of it. If today's good, tell me that too — I want both versions.\n\nAlways on your side,\nYour Promise Boy <3",
  },
  13: {
    type: "link",
    title: "A Song That Makes Me Think Of You",
    text: "One verryyy good yearning song, yeah just lovely, heard it a few times and yeah just think of you, how much I truly yearn for you <3",
    link: "https://open.spotify.com/track/2bcvooA6HEmVUneEGJnNZD?si=gx6_ehjaR_qVsbkgjTPChA&utm_source=copy-link",
    linkLabel: "Listen to it!",
  },
  14: {
    type: "photo",
    title: "You Knew Exactly What You Were Doing Baby",
    image: "assets/images/day-14.JPG", // tt image tongue, nail
    alt: "A favourite photo of us",
    text: "This photo... Yeah I was just... Saskreja siekalas mutee let's just say that... I think right before that I told u that I love u doin the lil nail thingy, the winks you do and when you stick your tongue out and you decided to do all three... Yeah I still come back to this pic once every few days, you are just so gorgeous babyyy!",
  },
  15: {
    type: "link",
    title: "That Song",
    text: "This song is truly magical... Every time I listen to it I just hear your voice singing it to me. The cold night breeze of August. You, just beautiful, singing it to me... That was so magical.",
    link: "https://open.spotify.com/track/1mKXFLRA179hdOWQBwUk9e?si=a950a6e4f62d4be0",
    linkLabel: "I think you know very well what song this is ;)",
  },
  16: {
    type: "voucher",
    title: "FNAF Evening",
    text: "Watching FNAF together on facetime. Or a movie of your choice.",
    voucherTitle: "One FNAF/film night",
    voucherDetails: "Whatever you choose baby.",
    voucherCode: "FNAF/FILM-NIGHT",
  },
  17: {
    type: "text",
    title: "One Thing I Really Appreciate",
    text: "One thing I really appreciate but don't thank you enough is how caring you really are. Of course you might have your evil moments or bad days but even through all of that you always check up on me. You always show me that I matter and that you care! You always find a way to make me feel seen. I love you so much baby <3",
  },
  18: {
    type: "link",
    title: "One Of Your Favorite Piano Songs",
    text: "Okay sooo from ur playlist I listened to most of the piano songs and I'd say this one is one of your favorites. From Charles at least it is. Love you baby <3",
    link: "https://open.spotify.com/track/5p1gnBx93R5lmiwzE5HvVj?si=bzqBc2bfTcO4H8iEi30mkA&utm_source=copy-link",
    linkLabel: "Listen to it!",
  },
  19: {
    type: "photo",
    title: "A Photo That Makes Me Smile",
    image: "assets/images/day-19.JPG", // beautiful black shirt wink christmas pic
    alt: "A photo that makes me smile",
    text: "Honestlyy I love this picture so muchh every time I go to stalk your reposts I see this as the cover for that video and I love ittt. Jau taa bikit pirms sakam runat, I think dienu pirms Lauras ballites atceros bija moment kad iegaju tava profile un bij tads DAAMMMNNNN she lookin hellaa good, soo gorgeousss. ",
  },
  20: {
    type: "list",
    title: "Reasons I Am Glad I Met You",
    text: "In no particular order.",
    items: [
      "Because you make me feel loved",
      "Because you make me feel seen",
      "Because you show me what true love looks like",
      "Because you are so awesome baby",
      "Because you make me a better man",
    ],
  },
  21: {
    type: "link",
    title: "Something To Watch Together",
    text: "A little film we could watch together.",
    link: "https://youtu.be/mP0VHJYFOAU?si=sK_AmPEAl1mrQcqm",
    linkLabel: "Open the link",
  },
  22: {
    type: "photo",
    title: "Muscle Mommy",
    image: "assets/images/day-22.jpg",
    alt: "Mmmhhmmm",
    text: "Yesss babbyyy flex those muscless show me what u goott mmhmm thats myy giirrlll. I love this picture so soooo much, like yess the make up you didd its so awesomee and the flexx mmmm yesss thats my giirrll siekalas mutee instantlyyy.",
  },
  23: {
    type: "text",
    title: "One More Sleep",
    text: "I cannot wait for tomorrow baby, honestly this is going to be awesomee, I love you so so much, I am so grateful that I will be able to spend Christmas together with youu! You truly are my Christmas miracle, the best gift I could ever ask for!!",
  },
  24: {
    type: "voucher",
    title: "The Big One",
    text: "Merry Christmas babyy. This is the last door, but it is not the last thing.",
    voucherTitle: "This beautiful evening will be spent togetherr",
    voucherDetails: "At your houusee, with your amazing family, I love youu so mucchh",
    voucherCode: "ALL-DAY",
  },
};

/* ------------------------------------------------------------
   Everything below this line is the calendar engine.
   You should not need to edit it unless you want to change the design.
   ------------------------------------------------------------ */

const calendarGrid = document.getElementById("calendarGrid");
const modal = document.getElementById("modal");
const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeButton = document.getElementById("closeButton");
const toast = document.getElementById("toast");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const progressHint = document.getElementById("progressHint");
const resetButton = document.getElementById("resetButton");
const subtitle = document.getElementById("subtitle");
const eyebrow = document.getElementById("eyebrow");

const opened = loadOpened();
let lastFocusedElement = null;
let toastTimer = null;

function loadOpened() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter(
        (day) =>
          Number.isInteger(day) &&
          day >= 1 &&
          day <= CONFIG.totalDays &&
          isUnlocked(day)
      )
    );
  } catch (error) {
    return new Set();
  }
}

function saveOpened() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify([...opened]));
  } catch (error) {
    // Private browsing or file:// may block localStorage. The calendar still works.
  }
}

function isUnlocked(day) {
  if (CONFIG.unlockAll) return true;
  const now = new Date();
  const unlockDate = new Date(CONFIG.year, 11, day, 0, 0, 0);
  return now >= unlockDate;
}

function formatDay(day) {
  return "December " + day;
}

function buildCalendar() {
  const fragment = document.createDocumentFragment();

  for (let day = 1; day <= CONFIG.totalDays; day += 1) {
    const unlocked = isUnlocked(day);
    const door = document.createElement("button");
    door.type = "button";
    door.className = "door";
    door.dataset.day = String(day);
    door.setAttribute(
      "aria-label",
      "Day " + day + (unlocked ? "" : ", locked until " + formatDay(day))
    );

    if (!unlocked) {
      door.classList.add("locked");
      door.setAttribute("aria-disabled", "true");
    }

    if (opened.has(day)) {
      door.classList.add("opened");
    }

    const number = document.createElement("span");
    number.className = "door-number";
    number.textContent = String(day);

    const label = document.createElement("span");
    label.className = "door-label";
    label.textContent = "Dec";

    const status = document.createElement("span");
    status.className = "door-status";
    status.textContent = opened.has(day)
      ? "Opened"
      : unlocked
        ? "Open me"
        : "Locked";

    door.append(number, label, status);

    door.addEventListener("click", () => {
      if (!isUnlocked(day)) {
        door.classList.remove("shake");
        void door.offsetWidth;
        door.classList.add("shake");
        showToast("This door opens on " + formatDay(day) + ".");
        return;
      }
      openDoor(day);
    });

    fragment.append(door);
  }

  calendarGrid.replaceChildren(fragment);
}

function makeParagraphs(text) {
  const fragment = document.createDocumentFragment();
  const paragraphs = String(text || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    fragment.append(p);
  });

  return fragment;
}

function makeCaption(text) {
  if (!text) return null;
  const caption = document.createElement("p");
  caption.className = "caption";
  caption.textContent = text;
  return caption;
}

function renderContent(data) {
  const fragment = document.createDocumentFragment();

  if (data.type === "photo") {
    if (data.image) {
      const image = document.createElement("img");
      image.src = data.image;
      image.alt = data.alt || data.title || "A photo";
      image.loading = "lazy";
      fragment.append(image);
    }
    fragment.append(makeParagraphs(data.text));
    const caption = makeCaption(data.caption);
    if (caption) fragment.append(caption);
    return fragment;
  }

  if (data.type === "audio") {
    fragment.append(makeParagraphs(data.text));
    if (data.audio) {
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.preload = "none";
      audio.src = data.audio;
      fragment.append(audio);
    }
    const caption = makeCaption(data.caption);
    if (caption) fragment.append(caption);
    return fragment;
  }

  if (data.type === "link") {
    fragment.append(makeParagraphs(data.text));
    if (data.link) {
      const link = document.createElement("a");
      link.className = "link-button";
      link.href = data.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = data.linkLabel || "Open the link";
      fragment.append(link);
    }
    return fragment;
  }

  if (data.type === "voucher") {
    fragment.append(makeParagraphs(data.text));

    const voucher = document.createElement("div");
    voucher.className = "voucher";

    const title = document.createElement("p");
    title.className = "voucher-title";
    title.textContent = data.voucherTitle || "A little voucher";

    const details = document.createElement("p");
    details.className = "voucher-details";
    details.textContent = data.voucherDetails || "";

    const code = document.createElement("span");
    code.className = "voucher-code";
    code.textContent = data.voucherCode || "WITH-LOVE";

    voucher.append(title, details, code);
    fragment.append(voucher);
    return fragment;
  }

  if (data.type === "list") {
    fragment.append(makeParagraphs(data.text));

    const list = document.createElement("ul");
    list.className = "reason-list";

    (data.items || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });

    fragment.append(list);
    return fragment;
  }

  fragment.append(makeParagraphs(data.text));
  return fragment;
}

function openDoor(day) {
  const data = days[day] || {
    type: "text",
    title: "Day " + day,
    text: "A little surprise is still being written for this day.",
  };

  lastFocusedElement = document.activeElement;
  modalDay.textContent = formatDay(day);
  modalTitle.textContent = data.title || "Day " + day;
  modalBody.replaceChildren(renderContent(data));

  modal.hidden = false;
  document.body.classList.add("modal-open");
  closeButton.focus();

  opened.add(day);
  saveOpened();
  updateDoor(day);
  updateProgress();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  modalBody.replaceChildren();

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function updateDoor(day) {
  const door = calendarGrid.querySelector('[data-day="' + day + '"]');
  if (!door) return;

  door.classList.add("opened");
  const status = door.querySelector(".door-status");
  if (status) status.textContent = "Opened";
}

function updateProgress() {
  const count = [...opened].filter(
    (day) => day >= 1 && day <= CONFIG.totalDays
  ).length;
  const percent = CONFIG.totalDays
    ? Math.round((count / CONFIG.totalDays) * 100)
    : 0;

  progressText.textContent = count + " of " + CONFIG.totalDays + " opened";
  progressFill.style.width = percent + "%";

  if (count === CONFIG.totalDays) {
    progressHint.textContent = "you found them all \u2665";
  } else if (CONFIG.unlockAll) {
    progressHint.textContent = "all doors unlocked";
  } else if (new Date() < new Date(CONFIG.year, 11, 1)) {
    progressHint.textContent = "first door opens December 1";
  } else {
    progressHint.textContent = "one door at a time";
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function resetCalendar() {
  opened.clear();
  saveOpened();
  buildCalendar();
  updateProgress();
  closeModal();
  showToast("Calendar reset.");
}

function makeSnow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const snowLayer = document.getElementById("snow");
  const count = 38;

  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 8 + Math.random() * 10 + "px";
    flake.style.animationDuration = 10 + Math.random() * 12 + "s";
    flake.style.animationDelay = -Math.random() * 20 + "s";
    flake.style.opacity = String(0.25 + Math.random() * 0.55);
    snowLayer.append(flake);
  }
}

function trapFocus(event) {
  if (event.key !== "Tab") return;

  const focusable = [
    ...modal.querySelectorAll(
      'button, [href], audio[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((element) => !element.disabled && element.offsetParent !== null);

  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function init() {
  if (CONFIG.testMode) {
    eyebrow.textContent = "Test version — all doors unlocked";
    if (CONFIG.name) {
      subtitle.textContent =
        CONFIG.totalDays + " tiny surprises for " + CONFIG.name + " — test version.";
    }
  } else if (CONFIG.name) {
    subtitle.textContent =
      CONFIG.totalDays +
      " tiny surprises for " +
      CONFIG.name +
      ", one for each day until Christmas.";
  }

  resetButton.hidden = !CONFIG.showReset;
  resetButton.addEventListener("click", resetCalendar);

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target.matches("[data-close]")) closeModal();
  });
  modal.addEventListener("keydown", trapFocus);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  buildCalendar();
  updateProgress();
  makeSnow();
}

init();
