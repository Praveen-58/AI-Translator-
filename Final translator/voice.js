
function startVoice() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech Recognition not supported!");
        return;
    }

    let recognition = new SpeechRecognition();

    recognition.lang =
        document.getElementById("source").value;

    recognition.onresult = function(event) {
        document.getElementById("input").value =
            event.results[0][0].transcript;
    };

    recognition.start();
}


async function translateText() {

    let text = document.getElementById("input").value;

    let from = document.getElementById("source").value;
    let to = document.getElementById("target").value;

    if (!text.trim()) {
        alert("Please speak first!");
        return;
    }

    let sourceLang = from.split("-")[0];

    let url =
      "https://api.mymemory.translated.net/get?q=" +           //api key 
      encodeURIComponent(text) +
      "&langpair=" + sourceLang + "|" + to;

    try {
        let response = await fetch(url);
        let data = await response.json();

        document.getElementById("output").value =
            data.responseData.translatedText;

    } catch (error) {
        alert("Translation failed!");
    }
}


function speakTranslation() {

    let text = document.getElementById("output").value;
    let language = document.getElementById("target").value;

    if (!text.trim()) {
        alert("Translate first!");
        return;
    }

    let speech = new SpeechSynthesisUtterance(text);

    speech.lang = language;

    window.speechSynthesis.speak(speech);
}
