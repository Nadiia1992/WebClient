const genreApiUrl = 'https://localhost:7182/api/Genre';

async function getGenres() {
    try {
        const response = await fetch(genreApiUrl);
        if (!response.ok) throw new Error("Помилка завантаження жанрів");

        const genres = await response.json();
        const tbody = document.getElementById("genresTable");

        tbody.innerHTML = "";
        genres.forEach(genre => {
            tbody.insertAdjacentHTML("beforeend", createGenreRow(genre));
        });
    } catch (error) {
        console.error(error);
    }
}

async function getGenre(id) {
    const response = await fetch(`${genreApiUrl}/${id}`);
    if (!response.ok) return;

    const genre = await response.json();
    const form = document.forms["genreForm"];

    form.elements["Id"].value = genre.id;
    form.elements["name"].value = genre.genre;
}

async function saveGenre(e) {
    e.preventDefault();

    const form = document.forms["genreForm"];
    const id = Number(form.elements["Id"].value);

    const genre = {
        id: id,
        genre: form.elements["name"].value
    };

    const response = await fetch(
        id === 0 ? genreApiUrl : `${genreApiUrl}/${id}`,
        {
            method: id === 0 ? "POST" : "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(genre)
        }
    );

    if (response.ok) {
        resetGenreForm();
        await getGenres();
    } else {
        alert("Помилка збереження жанру");
    }
}

async function deleteGenre(id) {
    if (!confirm("Видалити жанр?")) return;

    const response = await fetch(`${genreApiUrl}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) await getGenres();
}

function createGenreRow(genre) {
    return `
                <tr data-rowid="${genre.id}">
                    <td>${genre.id}</td>
                    <td>${genre.genre}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary editLink"
                                data-id="${genre.id}">Редагувати</button>
                        <button class="btn btn-sm btn-outline-danger removeLink"
                                data-id="${genre.id}">Видалити</button>
                    </td>
                </tr>`;
}

function resetGenreForm() {
    const form = document.forms["genreForm"];
    form.reset();
    form.elements["Id"].value = 0;
}