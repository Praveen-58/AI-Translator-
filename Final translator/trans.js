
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
