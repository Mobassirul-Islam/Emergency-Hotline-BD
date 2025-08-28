// Increase the heart count by clicking the heart icon in cards

const heartIcons = document.getElementsByClassName("fa-heart");

let heartCount = parseInt(document.getElementById("heart-count").innerText);

for (let i = 0; i < heartIcons.length; i++) {
	heartIcons[i].addEventListener("click", function () {
		heartCount++;
        document.getElementById("heart-count").innerText = heartCount;
	});
}


