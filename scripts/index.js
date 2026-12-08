const title = document.querySelector("title"),
	favicon = document.querySelector("[rel='shortcut icon']"),
	htmlCode = document.querySelector("code"),
	titleText = document.getElementById("title-text"),

	textbox = document.getElementById("textbox"),
	copyButton = document.getElementById("copy-button"),
	copyNotify = document.getElementById("copy-notify"),
	triggerChooseFavicon = document.getElementById("trigger-choose-favicon"),
	changeFavicon = document.getElementById("change-favicon"),
	faviconNameLabel = document.getElementById("favicon-name-label"),

	clipboard = navigator.clipboard;

function setHTMLCode(pageTitle) {
	title.textContent = pageTitle;
	titleText.textContent = pageTitle;
}

function copyHTMLCode() {
	clipboard.writeText(htmlCode.innerText);
	copyNotify.style.visibility = "visible";
	setTimeout(() => copyNotify.style.visibility = "hidden", 1300);
}

textbox.addEventListener("keyup", event => {
	const text = textbox.value;

	switch (text) {
		case "":
			setHTMLCode("Textbox changes page title");
			break;
		default:
			setHTMLCode(text);
			break;
	}

	switch (event.key) {
		case "Enter":
			copyHTMLCode();
			break;
	}
});

copyButton.addEventListener("click", copyHTMLCode);
changeFavicon.addEventListener("click", () => {
	triggerChooseFavicon.click();
});

triggerChooseFavicon.addEventListener("change", () => {
	const faviconFile = triggerChooseFavicon.files[0];

	URL.revokeObjectURL(favicon.href);
	favicon.href = URL.createObjectURL(faviconFile);
	faviconNameLabel.textContent = `Favicon: ${faviconFile.name}`;
});
