const singerApiUrl = 'https://localhost:7182/api/Singer';


async function getSingers() {
    try {
        const response = await fetch(singerApiUrl);
        if (!response.ok) throw new Error("Помилка завантаження виконавців");

        const singers = await response.json();
        const tbody = document.getElementById("singersTable");

        tbody.innerHTML = "";

        singers.forEach(singer => {
            tbody.insertAdjacentHTML("beforeend", createSingerRow(singer));
        });
    } catch (error) {
        console.error(error);
    }
}

async function getSinger(id) {
    try {
        const response = await fetch(`${singerApiUrl}/${id}`);
        if (!response.ok) return;

        const singer = await response.json();
        const form = document.forms["singerForm"];

        form.elements["Id"].value = singer.id;
        form.elements["Singer"].value = singer.singer;
        form.elements["Image"].value = singer.image || "";

        updateSingerPreview(singer.image);
    } catch (error) {
        console.error(error);
    }
}

async function saveSinger(e) {
    e.preventDefault();

    const form = document.forms["singerForm"];
    const id = Number(form.elements["Id"].value);

    const singer = {
        id: id,
        singer: form.elements["Singer"].value,
        image: form.elements["Image"].value
    };

    try {
        const response = await fetch(
            id === 0 ? singerApiUrl : `${singerApiUrl}/${id}`,
            {
                method: id === 0 ? "POST" : "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(singer)
            }
        );

        if (response.ok) {
            resetSingerForm();
            await getSingers();
        } else {
            alert("Помилка збереження виконавця");
        }
    } catch (error) {
        console.error(error);
    }
}

async function deleteSinger(id) {
    if (!confirm("Видалити цього виконавця?")) return;

    try {
        const response = await fetch(`${singerApiUrl}/${id}`, {
            method: "DELETE"
        });

        if (response.ok) await getSingers();
        else alert("Не вдалося видалити виконавця");
    } catch (error) {
        console.error(error);
    }
}

function createSingerRow(singer) {
    return `
                <tr data-rowid="${singer.id}">
                    <td>${singer.id}</td>
                    <td>
                        ${singer.image
            ? `<img src="https://localhost:7182${singer.image}"
                                    style="width:60px;height:60px;object-fit:cover;"
                                    class="rounded"
                                    alt="Фото виконавця">`
            : "Немає фото"}
                    </td>
                    <td>${singer.singer}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary editLink"
                                data-id="${singer.id}">Редагувати</button>
                        <button class="btn btn-sm btn-outline-danger removeLink"
                                data-id="${singer.id}">Видалити</button>
                    </td>
                </tr>`;
}

function resetSingerForm() {
    const form = document.forms["singerForm"];
    form.reset();
    form.elements["Id"].value = 0;
    updateSingerPreview("");
}

function updateSingerPreview(url) {
    const preview = document.getElementById("singerPreview");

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

function initSingerFileUpload() {
    const fileInput = document.getElementById("singerFile");

    if (!fileInput) return;

    fileInput.addEventListener("change", async function () {

        const file = this.files[0];

        if (!file) return;

        const formData = new FormData();
        formData.append("posterFile", file);

        try {
            const response = await fetch(`${singerApiUrl}/upload`, {
                method: "POST",
                body: formData
            });

            if (!response.ok)
                throw new Error("Помилка завантаження");

            const result = await response.json();

            document.forms["singerForm"]
                .elements["Image"].value = result.image;

            updateSingerPreview(result.image);

        } catch (error) {
            console.error(error);
            alert("Помилка завантаження фотографії");
        }
    });
}