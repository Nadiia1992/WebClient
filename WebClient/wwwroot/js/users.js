const userApiUrl = 'https://localhost:7182/api/User';


async function getUsers() {
    try {
        const response = await fetch(userApiUrl);

        if (!response.ok)
            throw new Error("Помилка завантаження користувачів");

        const users = await response.json();
        const tbody = document.getElementById("usersTable");

        tbody.innerHTML = "";

        users.forEach(user => {
            tbody.insertAdjacentHTML("beforeend", createUserRow(user));
        });

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


async function deleteUser(id) {
    if (!confirm("Видалити користувача?")) return;

    try {
        const response = await fetch(`${userApiUrl}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok)
            throw new Error("Не вдалося видалити користувача");

        await getUsers();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

function createUserRow(user) {
    return `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.login}</td>
            <td>${user.email}</td>
         
            <td>
    <button class="btn btn-sm btn-outline-danger removeLink"
            data-id="${user.id}">
        Видалити
    </button>
</td>
        </tr>
    `;
}