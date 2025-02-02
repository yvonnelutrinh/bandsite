const commentsWrapper = document.querySelector(".comments-wrapper");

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
  commentDate.textContent = timestamp;
  commentText.textContent = comment;

  // structure DOM
  commentDiv.append(commentAvatar, commentContents);
  commentContents.append(commentLabel, commentText);
  commentLabel.append(commentName, commentDate);

  return commentDiv;
}

// array of comments, in reverse-chronological
const allComments = [
  {
    name: "Victor Pinto",
    timestamp: "11/02/2023",
    comment:
      "This is art. This is inexplicable magic expressed in the purest " +
      "way, everything that makes up this majestic work deserves reverence. " +
      "Let us appreciate this for what it is and what it contains.",
  },
  {
    name: "Christina Cabrera",
    timestamp: "10/28/2023",
    comment:
      "I feel blessed to have seen them in person. What a show! They " +
      "were just perfection. If there was one day of my life I could " +
      "relive, this would be it. What an incredible day.",
  },
  {
    name: "Isaac Tadesse",
    timestamp: "10/20/2023",
    comment:
      "I can't stop listening. Every time I hear one of their songs " +
      "the vocals it gives me goosebumps. Shivers straight down my spine. " +
      "What a beautiful expression of creativity. Can't get enough.",
  },
];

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
renderComments(allComments); // initally renders comments

// function that links new comments to a new comment element and rerenders array
function commentSubmission(event) {
  event.preventDefault(); //prevent default page load behaviour

  const newName = event.target.addName.value.trim();
  const newComment = event.target.addComment.value.trim();

  if (newName !== "" && newComment !== "") {
    const commentTimestamp = new Date().toLocaleDateString("en-US", {
      month: "2-digit", // en-US shows as MM/DD/YYYY
      day: "2-digit", // have to enforce 2 digit for consistency
      year: "numeric",
    });

    const newCommentObj = {
      name: newName,
      timestamp: commentTimestamp,
      comment: newComment,
    };

    allComments.unshift(newCommentObj); //add new comment to top

    renderComments(allComments);
  }

  event.target.reset(); // clear form inputs
}

// add event listener to form submit
const formEl = document.querySelector("#comment-form");
formEl.addEventListener("submit", commentSubmission);
