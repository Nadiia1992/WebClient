
const songApiUrl = 'https://localhost:7182/api/Song';

async function getSongLists() {
    const singers = await (await fetch(singerApiUrl)).json();
    const genres = await (await fetch(genreApiUrl)).json();

    const singerSelect = document.getElementById("SingersId");
    const genreSelect = document.getElementById("GenreId");

    singerSelect.innerHTML = '<option value="0">Оберіть виконавця</option>';
    genreSelect.innerHTML = '<option value="0">Оберіть жанр</option>';

    singers.forEach(s => singerSelect.add(new Option(s.singer, s.id)));
    genres.forEach(g => genreSelect.add(new Option(g.genre, g.id)));
}

async function getSongs() {
    const response = await fetch(songApiUrl);
    const songs = await response.json();

    const tbody = document.getElementById("songsTable");
    tbody.innerHTML = "";

    songs.forEach(song => {
        tbody.insertAdjacentHTML("beforeend", createSongRow(song));
    });
}


async function getSong(id) {
    const response = await fetch(`${songApiUrl}/${id}`);
    if (!response.ok) return;

    const song = await response.json();
    const form = document.forms["songForm"];

    form.elements["Id"].value = song.id;
    form.elements["NameOfSong"].value = song.nameOfSong;
    form.elements["Foto"].value = song.foto || "";
    form.elements["AudioPath"].value = song.audioPath || "";
    form.elements["SingersId"].value = song.singersId;
    form.elements["GenreId"].value = song.genreId;

    updateSongPreview(song.foto);
}

async function saveSong(e) {
    e.preventDefault();

    const form = document.forms["songForm"];
    const id = Number(form.elements["Id"].value);

    let foto = form.elements["Foto"].value;
    let audioPath = form.elements["AudioPath"].value;

    const posterFile = document.getElementById("songImageFile").files[0];
    const audioFile = document.getElementById("audioFile").files[0];

    try {
        if (posterFile) {
            const data = new FormData();
            data.append("file", posterFile);

            const response = await fetch(`${songApiUrl}/uploadFoto`, {
                method: "POST",
                body: data
            });

            if (!response.ok) throw new Error(await response.text());

            foto = (await response.json()).path;
        }

        if (audioFile) {
            const data = new FormData();
            data.append("file", audioFile);

            const response = await fetch(`${songApiUrl}/uploadAudio`, {
                method: "POST",
                body: data
            });

            if (!response.ok) throw new Error(await response.text());

            audioPath = (await response.json()).path;
        }

        const song = {
            id: id,
            nameOfSong: form.elements["NameOfSong"].value,
            foto: foto,
            audioPath: audioPath,
            singersId: Number(form.elements["SingersId"].value),
            genreId: Number(form.elements["GenreId"].value),
            userId: 1,
            isAccepted: true
        };

        const response = await fetch(
            id === 0 ? songApiUrl : `${songApiUrl}/${id}`,
            {
                method: id === 0 ? "POST" : "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(song)
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        resetSongForm();
        await getSongs();

    } catch (error) {
        console.error("Деталі помилки:", error);
        alert("Помилка: " + error.message);
    }
}

async function deleteSong(id) {
    if (!confirm("Видалити пісню?")) return;

    const response = await fetch(`${songApiUrl}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) await getSongs();
}

function createSongRow(song) {
    return `
        <tr>
            <td>${song.id}</td>
            <td>
                ${song.foto
            ? `<img src="https://localhost:7182${song.foto}"
                        style="width:60px;height:60px;object-fit:cover;">`
            : "Немає фото"}
            </td>
<td>${song.nameOfSong}</td>
            <td>${song.singer}</td>
            <td>${song.genre}</td>
            <td>
                ${song.audioPath
            ? `<audio controls src="https://localhost:7182${song.audioPath}"></audio>`
            : "Немає аудіо"}
            </td>
            <td>
                <button class="btn btn-sm btn-outline-primary editLink"
                    data-id="${song.id}">Редагувати</button>
                <button class="btn btn-sm btn-outline-danger removeLink"
                    data-id="${song.id}">Видалити</button>
            </td>
        </tr>`;
}

function resetSongForm() {
    const form = document.forms["songForm"];
    form.reset();

    form.elements["Id"].value = 0;
    form.elements["Foto"].value = "";
    form.elements["AudioPath"].value = "";

    updateSongPreview("");
}

function updateSongPreview(url) {
    const preview = document.getElementById("songPreview");

    if (!preview) return;

    if (url) {
        preview.src = url.startsWith("http")
            ? url
            : `https://localhost:7182${url}`;

        preview.style.display = "inline-block";
    } else {
        preview.src = "";
        preview.style.display = "none";
    }
}