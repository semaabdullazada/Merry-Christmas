// Həm əsas banner, həm də rəylər üçün eyni funksiya işləyir
function slider(selector, size) {
  const root = find(selector);
  const dots = root.querySelector(".dots");
  let current = 0;
  let start = null;
  let lastWheel = 0;
  for (let i = 0; i < size; i++) {
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = selector.slice(1);
    radio.setAttribute("aria-label", "Slide " + (i + 1));
    radio.onchange = function () {
      show(i);
    };
    dots.append(radio);
  }
  function show(index) {
    if (index < 0) index = size - 1;
    if (index >= size) index = 0;
    current = index;
    dots.children[current].checked = true;
    if (selector === ".hero") {
      root.classList.toggle("second", current === 1);
    } else {
      find(".review h3").textContent = reviews[current][0];
      find(".review blockquote").textContent = reviews[current][1];
    }
    root.querySelector("div").classList.add("slide-in");
  }
  root.onanimationend = function () {
    root.querySelector("div").classList.remove("slide-in");
  };

  // Siçan və ya barmaq ən azı 35 piksel hərəkət edəndə slaydı dəyişm'
  root.onpointerdown = function (event) {
    if (
      event.button === 0 &&
      event.target.tagName !== "A" &&
      event.target.tagName !== "INPUT"
    )
      start = event.clientX;
  };
  window.addEventListener("pointerup", function (event) {
    if (start === null) return;
    const distance = start - event.clientX;
    start = null;
    if (distance > 35) show(current + 1);
    if (distance < -35) show(current - 1);
  });
  window.addEventListener("pointercancel", function () {
    start = null;
  });
  root.onwheel = function (event) {
    if (event.ctrlKey) return;
    let movement = event.deltaY;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (horizontal) movement = event.deltaX;
    if (Math.abs(movement) < 4) return;
    let next = current + 1;
    if (movement < 0) next = current - 1;
    // İlk və son slaydda səhifəni sürüşdürmə
    if (!horizontal && (next < 0 || next >= size)) return;
    event.preventDefault();
    if (Date.now() - lastWheel > 450) {
      show(next);
      lastWheel = Date.now();
    }
  };
  show(0);
}
const reviews = [
  [
    "Betty Moore",
    "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system.",
  ],
  [
    "Emily Rose",
    "The candle made our Christmas table feel so warm and inviting.",
  ],
  [
    "Anna Bell",
    "The tiny tree fit perfectly on our mantel, right between the stockings and the candles.",
  ],
];
slider(".hero", 2);
slider(".review", reviews.length);
find(".newsletter form").onsubmit = function (e) {
  e.preventDefault();
  localStorage.setItem(
    "christ.newsletter",
    find(".newsletter input").value.trim(),
  );
  find(".newsletter small").textContent =
    "Saved in this browser. Demo only, no emails will be sent.";
  e.target.reset();
};
