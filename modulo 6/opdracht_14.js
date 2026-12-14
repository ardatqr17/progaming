const studenten = [
  { naam: "Sarah", cijfers: [7.5, 8.0, 6.5, 9.0] },
  { naam: "Mohamed", cijfers: [6.0, 7.5, 8.5, 7.0] },
  { naam: "Lisa", cijfers: [9.0, 8.5, 9.5, 8.0] },
  { naam: "Ahmed", cijfers: [5.5, 6.0, 7.0, 6.5] },
  { naam: "Daan", cijfers: [4.5, 5.0, 6.0, 5.5] }
];

const fmt = getal => getal.toFixed(2);

function render() {
  const laagsteNietMeetellen =
    document.querySelector("#excludeLowest").checked;

  // Bereken voor iedere student het gemiddelde.
  const resultaten = studenten.map(student => {
    let cijfersVoorGemiddelde = student.cijfers;

    if (laagsteNietMeetellen && student.cijfers.length > 1) {
      const laagsteCijfer = Math.min(...student.cijfers);
      const laagsteIndex = student.cijfers.indexOf(laagsteCijfer);

      cijfersVoorGemiddelde = student.cijfers.filter(
        (_, index) => index !== laagsteIndex
      );
    }

    const totaal = cijfersVoorGemiddelde.reduce(
      (som, cijfer) => som + cijfer,
      0
    );

    return {
      ...student,
      gemiddelde: totaal / cijfersVoorGemiddelde.length
    };
  });

  // Zet de hoogste gemiddelden bovenaan.
  const ranglijst = [...resultaten].sort(
    (a, b) => b.gemiddelde - a.gemiddelde
  );

  // Selecteer studenten met minstens een 6 gemiddeld.
  const geslaagd = resultaten.filter(
    student => student.gemiddelde >= 6
  );

  // Bereken het klasgemiddelde.
  const klasTotaal = resultaten.reduce(
    (som, student) => som + student.gemiddelde,
    0
  );

  const klasGemiddelde = klasTotaal / resultaten.length;

  document.querySelector("#classAverage").textContent =
    fmt(klasGemiddelde);

  document.querySelector("#passCount").textContent =
    `${geslaagd.length} / ${resultaten.length}`;

  document.querySelector("#topAverage").textContent =
    fmt(ranglijst[0].gemiddelde);

  document.querySelector("#studentRows").innerHTML =
    ranglijst.map((student, index) => {
      const besteStudent = index === 0;
      const isGeslaagd = student.gemiddelde >= 6;

      return `
        <tr class="${besteStudent ? "best" : ""}">
          <td class="rank">${index + 1}</td>
          <td class="student">
            ${student.naam}
            ${besteStudent
              ? '<span class="best-tag">Beste student</span>'
              : ""}
          </td>
          <td class="grades">
            ${student.cijfers.map(cijfer => cijfer.toFixed(1)).join(" · ")}
          </td>
          <td class="average">${student.gemiddelde.toFixed(2)}</td>
          <td>
            <span class="status ${isGeslaagd ? "pass" : "fail"}">
              ${isGeslaagd ? "Geslaagd" : "Gezakt"}
            </span>
          </td>
        </tr>
      `;
    }).join("");

  document.querySelector("#passSummary").textContent =
    `${geslaagd.length} van de ${resultaten.length} studenten hebben een gemiddelde van 6,00 of hoger.`;

  const studentSelect = document.querySelector("#studentSelect");
  const huidigeKeuze = studentSelect.value;

  studentSelect.innerHTML = studenten
    .map(student =>
      `<option value="${student.naam}">${student.naam}</option>`
    )
    .join("");

  if (studenten.some(student => student.naam === huidigeKeuze)) {
    studentSelect.value = huidigeKeuze;
  }
}

document.querySelector("#excludeLowest").addEventListener(
  "change",
  render
);

document.querySelector("#gradeForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const gekozenNaam =
      document.querySelector("#studentSelect").value;

    const student = studenten.find(
      student => student.naam === gekozenNaam
    );

    const cijfer = Number(
      document.querySelector("#newGrade").value.replace(",", ".")
    );

    if (!student || cijfer < 1 || cijfer > 10) {
      return;
    }

    student.cijfers.push(cijfer);

    document.querySelector("#newGrade").value = "";
    document.querySelector("#message").textContent =
      `Cijfer ${cijfer.toFixed(1)} toegevoegd aan ${student.naam}.`;

    render();
  }
);

render();