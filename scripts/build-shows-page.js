function createShowContainer() {
  // create elements

  const contentDiv = document.createElement("main");
  const contentTitle = document.createElement("h2");
  const showsHeadersDiv = document.createElement("div");
  const showsHeaderWrapper = document.createElement("div");
  const showsHeaderDate = document.createElement("h3");
  const showsHeaderVenue = document.createElement("h3");
  const showsHeaderLocation = document.createElement("h3");
  const showsEmptyColumn = document.createElement("div");

  // add classes

  contentDiv.className = "content";
  contentTitle.className = "content__title";
  showsHeadersDiv.className = "shows";
  showsHeaderWrapper.className = "shows__headers";
  showsHeaderDate.className = "shows__title label";
  showsHeaderVenue.className = "shows__title label";
  showsHeaderLocation.className = "shows__title label";

  // set text content

  contentTitle.textContent = "Shows";
  showsHeaderDate.textContent = "Date";
  showsHeaderVenue.textContent = "Venue";
  showsHeaderLocation.textContent = "Location";

  //structure dom

  const footer = document.querySelector("footer");
  const body = document.querySelector("body");
  body.insertBefore(contentDiv, footer);
  contentDiv.append(contentTitle, showsHeadersDiv);
  showsHeadersDiv.append(showsHeaderWrapper);
  showsHeaderWrapper.append(
    showsHeaderDate,
    showsHeaderVenue,
    showsHeaderLocation,
    showsEmptyColumn
  );
}

createShowContainer();

// function that builds shows elements, adds classes, appends
function createShowEl(date, venue, location) {
  // create elements
  const showDiv = document.createElement("div");
  const showDateWrapper = document.createElement("div");
  const showDateHeader = document.createElement("p");
  const showDate = document.createElement("p");
  const showVenueWrapper = document.createElement("div");
  const showVenueHeader = document.createElement("p");
  const showVenue = document.createElement("p");
  const showLocationWrapper = document.createElement("div");
  const showLocationHeader = document.createElement("p");
  const showLocation = document.createElement("p");
  const showButtonWrapper = document.createElement("div");
  const showButton = document.createElement("button");

  // add classes

  showDiv.className = "show-content";
  showDateWrapper.className = "show-content__wrapper";
  showDateHeader.className = "show-content__header label";
  showDate.className = "show-content__date";
  showVenueWrapper.className = "show-content__wrapper";
  showVenueHeader.className = "show-content__header label";
  showLocationWrapper.className = "show-content__wrapper";
  showLocationHeader.className = "show-content__header label";
  showButton.className = "show-content__button";
  showButton.type = "submit";

  // set text content

  showDateHeader.textContent = "Date";
  showVenueHeader.textContent = "Venue";
  showLocationHeader.textContent = "Location";
  showButton.textContent = "Buy Tickets";

  showDate.textContent = date;
  showVenue.textContent = venue;
  showLocation.textContent = location;

  // structure DOM

  showDiv.append(
    showDateWrapper,
    showVenueWrapper,
    showLocationWrapper,
    showButtonWrapper
  );
  showDateWrapper.append(showDateHeader, showDate);
  showVenueWrapper.append(showVenueHeader, showVenue);
  showLocationWrapper.append(showLocationHeader, showLocation);
  showButtonWrapper.append(showButton);

  // return value

  return showDiv;
}

// array containing all shows as objects

const allShows = [
  {
    date: "Mon Sept 09 2024",
    venue: "Ronald Lane",
    location: "San Francisco, CA",
  },
  {
    date: "Tue Sept 17 2024",
    venue: "Pier 3 East",
    location: "San Francisco, CA",
  },
  {
    date: "Sat Oct 12 2024",
    venue: "View Lounge",
    location: "San Francisco, CA",
  },
  {
    date: "Sat Nov 16 2024",
    venue: "Hyatt Agency",
    location: "San Francisco, CA",
  },
  {
    date: "Fri Nov 29 2024",
    venue: "Moscow Center",
    location: "San Francisco, CA",
  },
  {
    date: "Wed Dec 18 2024",
    venue: "Press Club",
    location: "San Francisco, CA",
  },
];

// select the shows element
const showWrapper = document.querySelector(".shows");

// for each to render all the shows
allShows.forEach((show) => {
  const showEl = createShowEl(show.date, show.venue, show.location);
  showWrapper.append(showEl);
});

let selectedElement;
function selectShow(event) {
  if (selectedElement) {
    // if we have previously selected a show, un-select it
    selectedElement.className = selectedElement.className.split(" ")[0];
  }

  let clickedShowElement = event.target;
  while (clickedShowElement.className !== "show-content") {
    // if the selected element is a child of show-content, select the parent until element is show-content
    clickedShowElement = clickedShowElement.parentNode;
  }
  // apply selected styling to clicked show-content element
  clickedShowElement.className += " show-content--selected";
  selectedElement = clickedShowElement; // store clicked element so it can be unselected later
}

showWrapper.addEventListener("mousedown", selectShow);
