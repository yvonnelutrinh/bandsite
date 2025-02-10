import BandSiteApi from "./band-site-api.js";

const commentsWrapper = document.querySelector(".comments-wrapper");
const bandSiteApi = new BandSiteApi("70d9517d-ef1a-4a63-8389-b1f5063cd46d");

// function that creates the comment element and all its children
function createCommentEl(name, timestamp, comment) {
  // create elements
  const commentDiv = document.createElement("div");
  const commentAvatar = document.createElement("div");
  const commentContents = document.createElement("div");
  const commentLabel = document.createElement("div");
  const commentName = document.createElement("p");
  const commentDate = document.createElement("p");
  const commentText = document.createElement("p");

  // add classes
  commentDiv.className = "comment";
  commentAvatar.className = "comment__avatar";
  commentContents.className = "comment__contents";
  commentLabel.className = "comment__label";
  commentName.className = "comment__name";
  commentDate.className = "comment__date";

  //set text content
  commentName.textContent = name;
  commentDate.textContent = new Date(timestamp).toLocaleDateString("en-US", {
    month: "2-digit", // en-US shows as MM/DD/YYYY
    day: "2-digit", // have to enforce 2 digit for consistency
    year: "numeric",
  });
  commentText.textContent = comment;

  // structure DOM
  commentDiv.append(commentAvatar, commentContents);
  commentContents.append(commentLabel, commentText);
  commentLabel.append(commentName, commentDate);

  return commentDiv;
}

// array of comments, in reverse-chronological
const initialComments = await bandSiteApi.getComments();

// for each that adds the array objects to the comments wrapper
function renderComments(commentArray) {
  commentsWrapper.innerHTML = "";
  commentArray.forEach((comment, index) => {
    const commentEl = createCommentEl(
      comment.name,
      comment.timestamp,
      comment.comment
    );
    if (index === commentArray.length - 1) {
      // for the oldest comment we add a bottom border
      commentEl.className += " comment--last";
    }

    commentsWrapper.append(commentEl);
  });
}
renderComments(initialComments); // initally renders comments

// function that links new comments to a new comment element and rerenders array
async function commentSubmission(event) {
  event.preventDefault(); //prevent default page load behaviour

  const newName = event.target.addName.value.trim();
  const newComment = event.target.addComment.value.trim();

  if (newName !== "" && newComment !== "") {
    await bandSiteApi.postComment(newName, newComment);
    renderComments(await bandSiteApi.getComments());
  }

  event.target.reset(); // clear form inputs
}

// add event listener to form submit
const formEl = document.querySelector("#comment-form");
formEl.addEventListener("submit", commentSubmission);
