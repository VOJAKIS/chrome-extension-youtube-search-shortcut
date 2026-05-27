document.addEventListener("keydown", function (event) {
	// Check, if the Shift key is pressed with "/" or "?" (=? is beacuse of US layout)
	if (event.shiftKey && ("/" === event.key || "Slash" === event.code)) {
		// If the user is writing a comment, or other, don't focus
		const activeTag = document.activeElement
			? document.activeElement.tagName.toLowerCase()
			: "";
		const isInputForm = activeTag === "input" || activeTag === "textarea";
		const isContentEditable =
			document.activeElement && document.activeElement.isContentEditable;

		if (isInputForm || isContentEditable) {
			console.debug("Writing a comment, or other input.");
			return;
		}

		// Select the search element
		const searchBox = document.querySelector(`input[name="search_query"]`);
		if (!searchBox) {
			// If we are searching right now, return.
			console.debug("Already writing to search bar.");
			return;
		}

		event.preventDefault();
		searchBox.focus();
	}
});
