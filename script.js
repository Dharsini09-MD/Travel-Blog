document.getElementById("storyForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get the title and story
    var title = document.getElementById("title").value;
    var story = document.getElementById("story").value;

    // Check whether the fields are empty
    if (title.trim() === "" || story.trim() === "") {

        alert("Please enter both title and travel story!");

    }

    else {

        // Create a new article
        var newStory = document.createElement("article");

        var storyTitle = document.createElement("h3");
        storyTitle.textContent = title;

        var storyContent = document.createElement("p");
        storyContent.textContent = story;

        // Add title and story to article
        newStory.appendChild(storyTitle);
        newStory.appendChild(storyContent);

        // Display the story on the webpage
        document.getElementById("storyList").appendChild(newStory);

        alert("Your travel story has been posted successfully!");

        // Clear the input fields
        document.getElementById("title").value = "";
        document.getElementById("story").value = "";

    }

});