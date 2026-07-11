const memories = [

{
    image: "photos/1.jpg.jpeg",
    caption: "The day everything began ❤️"
},

{
    image: "photos/2.jpg.jpeg",
    caption: "One smile, a thousand memories."
},

{
    image: "photos/3.jpg.jpeg",
    caption: "My favorite place is beside you."
},

{
    image: "photos/4.jpg.jpeg",
    caption: "You make ordinary days unforgettable."
},

{
    image: "photos/5.jpg.jpeg",
    caption: "Every picture has a heartbeat."
},

{
    image: "photos/6.jpg.jpeg",
    caption: "One year later... I'd choose you again."
}

];


const container = document.getElementById("memoryContainer");

memories.forEach(memory => {

    const card = document.createElement("div");
    card.classList.add("memory");

    card.innerHTML = `
        <img src="${memory.image}">
        <div class="caption">${memory.caption}</div>
    `;

container.appendChild(card);

card.classList.add("hidden-memory");

setTimeout(() => {
    card.classList.add("show-memory");
}, memories.indexOf(memory) * 500);

});