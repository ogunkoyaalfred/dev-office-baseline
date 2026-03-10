const members = [
    {
        name: "Michael Akinloye",
        role: "Backend Developer",
        emal: "olumike3108@gmail.com",
    },
    {
        name: "Dounyi Awak",
        role: "Frontend Developer",
        emal: "awak.dounyi@gmail.com",
    },
    {
        name: "Olayinka Olayemi",
        role: "Frontend Developer",
        emal: "olayinka.olayemi@gmail.com",
    },
    {
        name: "Alfred Ogunkoya",
        role: "Backend Engineer",
        emal: "ogunkoya.alfred@gmail.com"
    },
    {
        name: "John Doe",
        role: "Frontend Engineer",
        emal: "john.doe@example.com"
    }
]

document.getElementById("section").innerHTML = members.map((member) => {
    return `
        <div class="card">
            <div class="avatar">${member.name.charAt(0)}</div>
            <h2>${member.name}</h2>
            <p>${member.role}</p>
            <a href="mailto:${member.emal}">${member.emal}</a>
        </div>
    `
}).join("")