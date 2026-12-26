// Change the words here to write your own letters.
const letters = [
  {
    color: "purple", friend: "bunny", seal: "★",
    title: "Open when you can't sleep",
    body: "Put the phone down after this, okay?\nBreathe in slowly, then out even slower.\nTomorrow can wait until tomorrow.",
    sign: "Sleepy hugs, Bunny"
  },
  {
    color: "moss", friend: "frog", seal: "✿",
    title: "Open when you feel stressed",
    body: "You don't have to do it all at once.\nPick one tiny thing and do only that.\nThen drink some water. I'll wait.",
    sign: "Ribbit and relax, Froggy"
  },
  {
    color: "pink", friend: "cat", seal: "♥",
    title: "Open when you miss me",
    body: "I'm probably thinking about you too.\nSend me a message, even a silly one.\nI would love to hear from you.",
    sign: "With all my heart, Kitty"
  },
  {
    color: "sky", friend: "chick", seal: "☁",
    title: "Open when you need a smile",
    body: "Reminder: someone is very glad you exist.\nYou make ordinary days nicer.\nNow go on, one little smile.",
    sign: "Chirp chirp, Chickie"
  }
];

// Little characters, drawn with SVG
const face = `
  <g fill="#4a3b52"><circle cx="45" cy="62" r="5"/><circle cx="75" cy="62" r="5"/></g>
  <g fill="#fff"><circle cx="47" cy="60" r="1.7"/><circle cx="77" cy="60" r="1.7"/></g>
  <g fill="#ff8fab" opacity=".55"><ellipse cx="34" cy="74" rx="8" ry="5"/><ellipse cx="86" cy="74" rx="8" ry="5"/></g>`;
const smile = `<path d="M52 72q4 6 8 0q4 6 8 0" fill="none" stroke="#4a3b52" stroke-width="3" stroke-linecap="round"/>`;
const line = `stroke="#4a3b52" stroke-width="3" stroke-linejoin="round"`;

const friends = {
  bunny: `<g fill="#fff" ${line}><ellipse cx="42" cy="26" rx="11" ry="24"/><ellipse cx="78" cy="26" rx="11" ry="24"/><ellipse cx="60" cy="68" rx="42" ry="36"/></g>
          <g fill="#f8b8cc"><ellipse cx="42" cy="24" rx="5" ry="15"/><ellipse cx="78" cy="24" rx="5" ry="15"/></g>${face}${smile}`,
  frog: `<g fill="#b9d77a" ${line}><circle cx="40" cy="38" r="17"/><circle cx="80" cy="38" r="17"/><ellipse cx="60" cy="69" rx="45" ry="34"/></g>
         <g fill="#4a3b52"><circle cx="40" cy="38" r="6"/><circle cx="80" cy="38" r="6"/></g>
         <g fill="#ff8fab" opacity=".55"><ellipse cx="32" cy="70" rx="8" ry="5"/><ellipse cx="88" cy="70" rx="8" ry="5"/></g>
         <path d="M44 72q16 14 32 0" fill="none" ${line} stroke-linecap="round"/>`,
  cat: `<g fill="#ffdca8" ${line}><path d="M22 56L24 16L52 36ZM98 56L96 16L68 36Z"/><ellipse cx="60" cy="66" rx="43" ry="36"/></g>${face}${smile}`,
  chick: `<path d="M60 30q-10-16 2-22q-2 10 8 14" fill="#ffe17a" ${line}/>
          <circle cx="60" cy="66" r="39" fill="#ffe17a" ${line}/>${face}
          <path d="M52 70h16l-8 10z" fill="#ffa552" ${line}/>`
};
const draw = name => `<svg viewBox="0 0 120 108" aria-hidden="true">${friends[name]}</svg>`;

const mailbox = document.getElementById("mailbox");
const dialog = document.getElementById("letter");
let opened = null;

letters.forEach(letter => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `envelope ${letter.color}`;
  button.innerHTML = `
    <span class="art">
      <span class="back"></span>
      <span class="friend">${draw(letter.friend)}</span>
      <span class="front"></span>
      <span class="flap"></span>
      <span class="seal">${letter.seal}</span>
    </span>
    <span>${letter.title}</span>`;
  button.addEventListener("click", () => openLetter(button, letter));
  mailbox.append(button);
});

function openLetter(button, letter) {
  if (opened) return;           // ignore double clicks while one is opening
  opened = button;
  button.classList.add("opening");
  setTimeout(() => {
    dialog.className = letter.color;
    document.getElementById("letter-friend").innerHTML = draw(letter.friend);
    document.getElementById("letter-title").textContent = letter.title;
    document.getElementById("letter-body").textContent = letter.body;
    document.getElementById("letter-sign").textContent = letter.sign;
    dialog.showModal();
  }, 450);
}

document.getElementById("close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => {
  if (opened) opened.classList.remove("opening");
  opened = null;
});
