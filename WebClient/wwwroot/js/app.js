
const content = document.getElementById("content");
const menuLinks = document.querySelectorAll("[data-page]");

menuLinks.forEach(link => {
    link.addEventListener("click", async function (e) {
        e.preventDefault();

        const page = this.dataset.page;

        menuLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");



        if (page === "genres") {
            const template = document.getElementById("genresTemplate");
            content.replaceChildren(template.content.cloneNode(true));

            document.getElementById("genreForm")
                .addEventListener("submit", saveGenre);

            document.getElementById("resetBtn")
                .addEventListener("click", resetGenreForm);

            document.getElementById("genresTable")
                .addEventListener("click", e => {
                    const id = e.target.dataset.id;

                    if (e.target.classList.contains("editLink"))
                        getGenre(id);

                    if (e.target.classList.contains("removeLink"))
                        deleteGenre(id);
                });

            await getGenres();
        }

        else if (page === "singers") {
            const template = document.getElementById("singersTemplate");
            content.replaceChildren(template.content.cloneNode(true));

            initSingerFileUpload();

            document.getElementById("singerForm")
                .addEventListener("submit", saveSinger);

            document.getElementById("resetSingerBtn")
                .addEventListener("click", resetSingerForm);

            document.getElementById("singersTable")
                .addEventListener("click", e => {
                    const id = e.target.dataset.id;

                    if (e.target.classList.contains("editLink"))
                        getSinger(id);

                    if (e.target.classList.contains("removeLink"))
                        deleteSinger(id);
                });

            document.getElementById("singerForm")
                .elements["Image"]
                .addEventListener("input", e =>
                    updateSingerPreview(e.target.value));

            await getSingers();
        }

        else if (page === "songs") {
            const template = document.getElementById("songsTemplate");
            content.replaceChildren(template.content.cloneNode(true));

            document.getElementById("songForm")
                .addEventListener("submit", saveSong);

            document.getElementById("resetSongBtn")
                .addEventListener("click", resetSongForm);

            document.getElementById("songsTable")
                .addEventListener("click", e => {
                    const id = e.target.dataset.id;

                    if (e.target.classList.contains("editLink"))
                        getSong(id);

                    if (e.target.classList.contains("removeLink"))
                        deleteSong(id);
                });

            document.getElementById("songImageFile")
                .addEventListener("change", function () {
                    const file = this.files[0];

                    if (!file) return;

                    const preview = document.getElementById("songPreview");
                    preview.src = URL.createObjectURL(file);
                    preview.style.display = "inline-block";
                });

            await getSongLists();
            await getSongs();
        }

        else if (page === "users") {
            const template = document.getElementById("usersTemplate");
            content.replaceChildren(template.content.cloneNode(true));


            document.getElementById("usersTable")
                .addEventListener("click", e => {
                    const id = e.target.dataset.id;

                    if (e.target.classList.contains("removeLink")) {
                        deleteUser(id);
                    }
                });

            await getUsers();
        }
        else {
            content.innerHTML = `<h2>${this.textContent}</h2>`;

        }
    });
});