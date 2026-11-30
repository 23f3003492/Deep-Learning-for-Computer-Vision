
(function () {
    const records = Object.values(
        window.VisionAtlasUnits || {}
    ).flat();

    records.push(...(window.VisionAtlasExtra || []));

    records.sort((a, b) => a.index - b.index);

    const lessons = records.map(record => record.lesson);

    const data = document.createElement("script");

    data.id = "lesson-data";
    data.type = "application/json";
    data.textContent = JSON.stringify(lessons);

    document.body.appendChild(data);

    window.VisionAtlasLessons = lessons;
})();
