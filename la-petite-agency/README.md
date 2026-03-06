You’re **not broken** — GSAP syntax is just one of those things that evaporates from memory the moment you blink 😅
So let’s fix that properly.

Below is a **practical GSAP cheat sheet tailored for Next.js (App Router + React)**.
No theory overload. Just **copy → paste → tweak**.

---

# 🧠 GSAP Cheat Sheet for Next.js (React)

## 0️⃣ Install & Setup (once)

```bash
npm install gsap @gsap/react
```

```ts
"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);
```

---

## 1️⃣ Basic Pattern (YOU’LL USE THIS 90% OF THE TIME)

```tsx
"use client";

export default function Page() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(".box", {
        x: 200,
        duration: 1,
      });
    },
    { scope: container } // IMPORTANT
  );

  return (
    <div ref={container}>
      <div className="box">Hello</div>
    </div>
  );
}
```

🧠 **Rule**:

* `useRef` → wrap your section
* `scope` → avoids selector hell & memory leaks

---

## 2️⃣ Core GSAP Methods (MEMORIZE THESE 4)

### ▶️ `gsap.to()`

```ts
gsap.to(".box", {
  x: 100,
  opacity: 1,
  duration: 1,
});
```

### ◀️ `gsap.from()`

```ts
gsap.from(".box", {
  y: 50,
  opacity: 0,
  duration: 1,
});
```

### 🔁 `gsap.fromTo()`

```ts
gsap.fromTo(
  ".box",
  { opacity: 0 },
  { opacity: 1, duration: 1 }
);
```

### 🧩 `gsap.set()`

```ts
gsap.set(".box", { opacity: 0 });
```

---

## 3️⃣ Timeline (WHEN animations depend on each other)

```ts
const tl = gsap.timeline();

tl.from(".title", { y: 50, opacity: 0 })
  .from(".text", { opacity: 0 }, "-=0.3")
  .to(".box", { x: 100 });
```

🧠 **Use timeline when:**

* Sequence matters
* Multiple animations feel “chained”
* You want delays without chaos

---

## 4️⃣ Easing Cheat Sheet

```ts
ease: "power1.out"
ease: "power2.inOut"
ease: "expo.out"
ease: "back.out(1.7)"
```

🔥 Most used:

* `"power2.out"`
* `"expo.out"`

---

## 5️⃣ Hover Animation

```tsx
<div
  className="box"
  onMouseEnter={() =>
    gsap.to(".box", { scale: 1.1, duration: 0.3 })
  }
  onMouseLeave={() =>
    gsap.to(".box", { scale: 1, duration: 0.3 })
  }
/>
```

🧠 Pro tip: **use refs for multiple elements**

---

## 6️⃣ Click Animation

```ts
onClick={() => {
  gsap.to(".box", {
    rotation: 360,
    duration: 0.6,
    ease: "power2.out",
  });
}}
```

---

## 7️⃣ Animating Multiple Elements (stagger 🔥)

```ts
gsap.from(".item", {
  y: 30,
  opacity: 0,
  stagger: 0.1,
});
```

```ts
stagger: {
  each: 0.1,
  from: "center",
}
```

---

## 8️⃣ ScrollTrigger (MOST COMMON USE CASE)

```ts
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
```

```ts
gsap.from(".section", {
  scrollTrigger: {
    trigger: ".section",
    start: "top 80%",
    end: "bottom 20%",
    scrub: true,
  },
  y: 100,
  opacity: 0,
});
```

🧠 Remember:

* `trigger` → element to watch
* `start` → when animation begins
* `scrub` → ties animation to scroll

---

## 9️⃣ Word / Letter Animation (Text split)

```ts
gsap.from(".word", {
  opacity: 0,
  y: 20,
  stagger: 0.05,
});
```

🧠 You split text in JSX, GSAP just animates.

---

## 🔟 Cleanup / Auto Revert (IMPORTANT IN NEXT.JS)

```ts
useGSAP(() => {
  gsap.to(".box", { x: 100 });
});
```

✔ Automatically cleans on route change
✔ No memory leaks
✔ No double animations

---

## 1️⃣1️⃣ Updating GSAP When You Save (Dev Mode Fix)

If GSAP doesn’t update on hot reload:

```ts
useGSAP(() => {
  gsap.killTweensOf(".box");

  gsap.to(".box", {
    x: 200,
  });
});
```

---

## 🧠 Mental Model (THIS IS GOLD)

| If you want...    | Use                 |
| ----------------- | ------------------- |
| One animation     | `gsap.to()`         |
| Entrance effect   | `gsap.from()`       |
| Control start/end | `fromTo()`          |
| Many steps        | `timeline()`        |
| On scroll         | `ScrollTrigger`     |
| On hover/click    | event + `gsap.to()` |

---

## 🔖 My Recommendation

👉 Save this as `gsap-cheatsheet.md`
👉 Bookmark it
👉 Stop trying to memorize — **recognition > memory**

If you want next:

* 🔥 **GSAP + Tailwind patterns**
* 🔥 **GSAP text animations (word/letter reveal)**
* 🔥 **GSAP performance rules (no jank)**

Just tell me 👀
