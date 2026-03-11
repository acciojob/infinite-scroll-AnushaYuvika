//your code here!
const list = document.querySelector("ol");

let count = 1;

for (let i=1; i<=10; i++) {
	const li = document.createElement("li");
	li.textContent = `Item ${count++}`;
	list.appendChild(li);
}

list.addEventListener("scroll", () => {
	if (list.scrollTop + list.clientHeight >= list.scrollHeight) {
		for (let i=0; i<2; i++) {
			const li = document.createElement("li");
			li.textContent = `Item ${count++}`;
			list.appendChild(li);
		}
	}
})
