(function () {
  const consonants = new Map([
    ["क", "k"], ["ख", "kh"], ["ग", "g"], ["घ", "gh"], ["ङ", "ṅ"],
    ["च", "c"], ["छ", "ch"], ["ज", "j"], ["झ", "jh"], ["ञ", "ñ"],
    ["ट", "ṭ"], ["ठ", "ṭh"], ["ड", "ḍ"], ["ढ", "ḍh"], ["ण", "ṇ"],
    ["त", "t"], ["थ", "th"], ["द", "d"], ["ध", "dh"], ["न", "n"],
    ["प", "p"], ["फ", "ph"], ["ब", "b"], ["भ", "bh"], ["म", "m"],
    ["य", "y"], ["र", "r"], ["ल", "l"], ["व", "v"], ["श", "ś"],
    ["ष", "ṣ"], ["स", "s"], ["ह", "h"], ["ळ", "ḷ"]
  ]);
  const nuktaConsonants = new Map([
    ["क़", "q"], ["ख़", "x"], ["ग़", "ġ"], ["ज़", "z"],
    ["ड़", "ṛ"], ["ढ़", "ṛh"], ["फ़", "f"]
  ]);
  const vowels = new Map([
    ["अ", "a"], ["आ", "ā"], ["इ", "i"], ["ई", "ī"], ["उ", "u"],
    ["ऊ", "ū"], ["ऋ", "ṛ"], ["ॠ", "ṝ"], ["ऌ", "ḷ"], ["ॡ", "ḹ"],
    ["ए", "e"], ["ऐ", "ai"], ["ओ", "o"], ["औ", "au"], ["ऑ", "ɔ"],
    ["ऍ", "æ"]
  ]);
  const vowelSigns = new Map([
    ["ा", "ā"], ["ि", "i"], ["ी", "ī"], ["ु", "u"], ["ू", "ū"],
    ["ृ", "ṛ"], ["ॄ", "ṝ"], ["ॢ", "ḷ"], ["ॣ", "ḹ"], ["े", "e"],
    ["ै", "ai"], ["ो", "o"], ["ौ", "au"], ["ॅ", "æ"], ["ॉ", "ɔ"]
  ]);
  const specialCharacters = new Map([
    ["ं", "ṃ"], ["ँ", "\u0303"], ["ः", "ḥ"], ["ऽ", "’"], ["ॐ", "oṃ"],
    ["।", "|"], ["॥", "||"]
  ]);
  const devanagariDigits = "०१२३४५६७८९";
  const diacriticKeyboard = document.getElementById("diacritic-keyboard");
  const diacriticToggle = document.getElementById("diacritic-toggle");
  const input = document.getElementById("legacy_text");
  const romanOutput = document.getElementById("roman_text");
  const ipaOutput = document.getElementById("unicode_text");

  function toRomanagri(text) {
    const characters = Array.from(text);
    let result = "";
    let hasPendingConsonant = false;

    for (let index = 0; index < characters.length; index += 1) {
      const character = characters[index];
      const nuktaForm = character + (characters[index + 1] || "");
      const consonant = nuktaConsonants.get(nuktaForm) || consonants.get(character);

      if (consonant) {
        if (nuktaConsonants.has(nuktaForm)) index += 1;
        result += consonant + "a";
        hasPendingConsonant = true;
      } else if (vowelSigns.has(character)) {
        if (hasPendingConsonant) result = result.slice(0, -1);
        result += vowelSigns.get(character);
        hasPendingConsonant = false;
      } else if (character === "्") {
        if (hasPendingConsonant) result = result.slice(0, -1);
        hasPendingConsonant = false;
      } else if (vowels.has(character)) {
        result += vowels.get(character);
        hasPendingConsonant = false;
      } else if (specialCharacters.has(character)) {
        result += specialCharacters.get(character);
        hasPendingConsonant = false;
      } else if (character === "़") {
        hasPendingConsonant = false;
      } else if (devanagariDigits.includes(character)) {
        result += devanagariDigits.indexOf(character);
        hasPendingConsonant = false;
      } else {
        result += character;
        hasPendingConsonant = false;
      }
    }

    return result;
  }

  function updateWriterOutputs() {
    romanOutput.value = toRomanagri(input.value);
    if (input.value.trim() === "") {
      ipaOutput.value = "";
    } else {
      Devanagari_to_IPA();
    }
  }

  input.addEventListener("input", updateWriterOutputs);
  window.updateWriterOutputs = updateWriterOutputs;

  diacriticToggle.addEventListener("click", function () {
    const isExpanded = diacriticToggle.getAttribute("aria-expanded") === "true";
    diacriticToggle.setAttribute("aria-expanded", String(!isExpanded));
    diacriticKeyboard.hidden = isExpanded;
  });

  diacriticKeyboard.querySelectorAll("[data-mark]").forEach(function (button) {
    button.addEventListener("click", function () {
      const start = romanOutput.selectionStart;
      const end = romanOutput.selectionEnd;
      romanOutput.setRangeText(button.getAttribute("data-mark"), start, end, "end");
      romanOutput.focus();
    });
  });

  updateWriterOutputs();
})();
