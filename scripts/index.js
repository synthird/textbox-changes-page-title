const title = document.querySelector("title"),
	textbox = document.getElementById("textbox"),

	// Copy HTML code variables
	copyButton = document.getElementById("copy-button"),
	copyNotify = document.getElementById("copy-notify"),
	clipboard = navigator.clipboard,

	// Set favicon variables
	favicon = document.querySelector("[rel='shortcut icon']"),
	setFaviconButton = document.getElementById("set-favicon-button"),
	faviconNameLabel = document.getElementById("favicon-name-label"),
	triggerSetFavicon = document.getElementById("trigger-set-favicon"),

	// Code block variables
	htmlCode = document.querySelector("code"),
	titleText = document.getElementById("title-text");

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
setFaviconButton.addEventListener("click", () => {
	triggerSetFavicon.click();
});

triggerSetFavicon.addEventListener("change", () => {
	const faviconFile = triggerSetFavicon.files[0];

	URL.revokeObjectURL(favicon.href);
	favicon.href = URL.createObjectURL(faviconFile);
	faviconNameLabel.textContent = `Favicon: ${faviconFile.name}`;
});
