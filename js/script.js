// Increase the heart count by clicking the heart icon in cards

const heartIcons = document.getElementsByClassName("fa-heart");

let heartCount = parseInt(document.getElementById("heart-count").innerText);

for (let i = 0; i < heartIcons.length; i++) {
	heartIcons[i].addEventListener("click", function () {
		heartCount++;
		document.getElementById("heart-count").innerText = heartCount;
	});
}

// Call button functionalities

const cardContainer = document.getElementById("card-container");

cardContainer.addEventListener("click", function (event) {
	if (
		event.target.classList.contains("call-btn") ||
		event.target.classList.contains("fa-phone")
	) {
		let callCredit = parseInt(document.getElementById("call-credit").innerText);
		if (callCredit < 20) {
			alert(
				"Sorry, Your Call credit is less than 20. Please recharge credit and try again, Thank you!"
			);
		} else {
			const serviceInfo = event.target.closest("#service-info-card");

			const serviceName = serviceInfo.querySelector("#service-name").innerText;
			const serviceNumber =
				serviceInfo.querySelector("#service-number").innerText;

			alert(`Calling: ${serviceName} (${serviceNumber})`);

			// Reduce the credit
			callCredit -= 20;
			document.getElementById("call-credit").innerText = callCredit;

			// Call history list

			const callHistory = document.getElementById("call-history-container");

			const parentDiv = document.createElement("div");
			parentDiv.classList = "bg-[#FAFAFA] rounded-lg p-3 mb-2";

			const childDiv = document.createElement("div");
			childDiv.classList = "flex justify-between items-center gap-1";

			const innerChildDiv1 = document.createElement("div");

			const innerChildDiv1Title = document.createElement("h3");
			innerChildDiv1Title.classList =
				"text-[#111111] font-sans text-base font-semibold mb-1";
			innerChildDiv1Title.innerText = serviceName;

			const innerChildDiv1Number = document.createElement("p");
			innerChildDiv1Number.classList =
				"text-[#5C5C5C] font-normal font-sans text-base";
			innerChildDiv1Number.innerText = serviceNumber;

			// get the exact time
			const now = new Date();

			let hours = now.getHours();
			let minutes = now.getMinutes();
			let seconds = now.getSeconds();

			const format = hours >= 12 ? "PM" : "AM";

			hours = hours % 12;
			hours = hours ? hours : 12;

			const strHours = String(hours).padStart(2, "0");
			const strMinutes = String(minutes).padStart(2, "0");
			const strSeconds = String(seconds).padStart(2, "0");
			// get time end

			const innerChildP2 = document.createElement("p");
			innerChildP2.classList = "text-[#111111] font-normal font-sans text-base";
			innerChildP2.innerText = `${strHours}:${strMinutes}:${strSeconds} ${format}`;

			callHistory.appendChild(parentDiv);
			parentDiv.appendChild(childDiv);
			childDiv.appendChild(innerChildDiv1);
			childDiv.appendChild(innerChildP2);
			innerChildDiv1.appendChild(innerChildDiv1Title);
			innerChildDiv1.appendChild(innerChildDiv1Number);
		}
	}

	// Clear btn functionalities

	if (event.target.classList.contains("clr-btn")) {
		const callHistory = document.getElementById("call-history-container");
		for (let i = callHistory.children.length - 1; i > 0; i--) {
			callHistory.removeChild(callHistory.children[i]);
		}
	}

	// copy btn functionalities

	if (
		event.target.classList.contains("fa-copy") ||
		event.target.classList.contains("copy-btn")
	) {
		const serviceInfo = event.target.closest("#service-info-card");
		const textToCopy = serviceInfo.querySelector("#service-number").innerText;

		navigator.clipboard
			.writeText(textToCopy)
			.then(() => {
				alert("Copied Successfully! " + textToCopy);
			})
			.catch((err) => {
				console.error("Failed to copy", err);
			});

		// increase the copy count
		let copyCount = parseInt(document.getElementById("copy-count").innerText);
        copyCount++;
        document.getElementById("copy-count").innerText = copyCount;
	}
});
