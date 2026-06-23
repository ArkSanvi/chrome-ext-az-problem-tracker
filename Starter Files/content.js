// content.js
// Author:
// Author URI: https://
// Author Github URI: https://www.github.com/
// Project Repository URI: https://github.com/
// Description: Handles all the webpage level activities (e.g. manipulating page data, etc.)
// License: MIT
const bookmarkImgURL = chrome.runtime.getURL("assets/bookmark.png");

const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY";

window.addEventListener("load", () => {
    setTimeout(addbookmarkbutton, 2000);
});

const observer = new MutationObserver(() => { 
    if(onProblemsPage()){  addbookmarkbutton();
}
});
observer.observe(document.body , {childList : true, subtree : true});

//addbookmarkbutton();

function onProblemsPage(){
    return window.location.pathname.startsWith('/problems/');
}

function addbookmarkbutton() {
    console.log("Trigering");
    if( !onProblemsPage() || document.getElementById("add-bookmark-button"))  return;
    if (document.getElementById("add-bookmark-button")) {
        return;
    }
    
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

    bookmarkbutton.addEventListener("click", addNewBookmarkHandler);
}

async function addNewBookmarkHandler() {
    const currentBookmarks = await getCurrentBookmark();

    const azProblemURL = window.location.href ;
    const uniqueId = extractUniqueId(azProblemURL);

    const problemName =
    document.querySelector("h4.font-rubik")
        ?.textContent
        .trim();

console.log(problemName);
console.log(uniqueId);

if (currentBookmarks.some((bookmark)=> bookmark.id == uniqueId)) return ;

const bookmarkObj ={
    id : uniqueId,
    name : problemName,
    url : azProblemURL
}

const updatedBookmarks = [...currentBookmarks,bookmarkObj];

chrome.storage.sync.set({[AZ_PROBLEM_KEY]: updatedBookmarks}, () => {
    console.log( "updated the bookmarks correctly to ", updatedBookmarks );
});
 
}

function extractUniqueId(url) {
    const start = url.indexOf("/problems/") + "/problems/".length;
    const end = url.indexOf("?", start);

    return end === -1
        ? url.substring(start)
        : url.substring(start, end);
}

function getCurrentBookmark(){
    return new Promise((resolve, reject)=>{
    chrome.storage.sync.get([AZ_PROBLEM_KEY], (results) =>{
       resolve(results[AZ_PROBLEM_KEY]|| []);
    });
});
}
