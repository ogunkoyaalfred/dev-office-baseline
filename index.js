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
        name: "Olayinka Daniel",
        role: "Frontend Developer",
        emal: "olayinka.daniel@gmail.com",
    },
    {
        name: "Alfred Ogunkoya",
        role: "Backend Engineer",
        emal: "ogunkoya.alfred@gmail.com"
    },
    {
        name: "John Doe",
        role: "Frontend Engineer",
        emal: "john.doe@gmail.com"
    }
]

function renderMembers(list) {
    document.getElementById("section").innerHTML = list.map((member) => `
        <div class="card">
            <div class="avatar">${member.name.charAt(0)}</div>
            <h2>${member.name}</h2>
            <p>${member.role}</p>
            <a href="mailto:${member.emal}">${member.emal}</a>
        </div>
    `).join("")
}


renderMembers(members)


document.getElementById("filter").addEventListener("change", (e) => {
    const filterValue = e.target.value.toLowerCase()
    const filtered = filterValue ? members.filter(m => m.role.toLowerCase().includes(filterValue)) : members
    renderMembers(filtered)
})