// content.js
// Author:
// Author URI: https://
// Author Github URI: https://www.github.com/
// Project Repository URI: https://github.com/
// Description: Handles all the webpage level activities (e.g. manipulating page data, etc.)
// License: MIT
const bookmarkImgURL = chrome.runtime.getURL("assets/bookmark.png");

window.addEventListener("load", () => {
    setTimeout(addbookmarkbutton, 2000);
});

function addbookmarkbutton() {

    const bookmarkbutton = document.createElement("img");

    bookmarkbutton.id = "add-bookmark-button";
    bookmarkbutton.src = bookmarkImgURL;
    bookmarkbutton.style.height = "30px";
    bookmarkbutton.style.width = "30px";
    bookmarkbutton.style.marginLeft = "10px";
    bookmarkbutton.style.cursor = "pointer";

    const bookmarkButton = document.querySelector(
        'button[aria-label="Add problem to bookmark"]'
    );

    if (!bookmarkButton) {
        console.log("Bookmark button not found");
        return;
    }

    bookmarkButton.insertAdjacentElement(
        "afterend",
        bookmarkbutton
    );

    console.log("Custom bookmark button added");
}

