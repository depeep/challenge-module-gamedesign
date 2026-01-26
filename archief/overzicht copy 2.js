
// Zorg dat html2pdf via <script> in HTML geladen is, niet via import

function fetchContent() {
  fetch('http://localhost:3000/leskaarten/ALL')
    .then(res => res.json())
    .then(data => {
      const lijst = document.getElementById('leskaartLijst');
      lijst.innerHTML = '';

      data.forEach(contentItem => {
        const div = document.createElement('div');
        div.classList.add('leskaart-item');

        let html = `
          <section class="leskaart">
            <div id="titel" class="kaart">
              <h1>${contentItem.titel}</h1>
            </div>

            <div id="theorie-met-afbeeldingen" class="kaart">
              <div class="theorie-tekst">${contentItem.theorie}</div>
              <div class="afbeeldingen-container">
                <div class="afbeelding"><img src="${contentItem.afb1}" alt="Afbeelding 1"></div>
              </div>
            </div>
        `;

        if (contentItem.opdracht !== 'x') {
          html += `
            <div id="opdracht-met-afbeeldingen" class="kaart">
              <div class="opdracht-container">
                <div class="opdracht-tekst">
                  <img class="icoon" src="./img/controller-icon.png" alt="Controller icoon">
                  ${contentItem.opdracht}
                </div>
          `;
          if (contentItem.afb2 !== 'x') {
            html += `
                <div class="afbeelding"><img src="${contentItem.afb2}" alt="Afbeelding 2"></div>
            `;
          }
          html += `
              </div>
            </div>
            <div id="antwoord" class="kaart">
              <label for="antwoord">Antwoord:</label><br>
              <textarea class="input" id="antwoord" placeholder="Typ hier je antwoord..."></textarea>
            </div>
          `;
        }

        html += `</section>`;
        div.innerHTML = html;
        lijst.appendChild(div);
      });
    })
    .catch(err => console.error('Fout bij ophalen:', err));
}

// Download als Word
function downloadWord() {
  const content = document.getElementById('leskaartLijst').innerHTML;
  const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'leskaarten.doc';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Download als PDF
function downloadPDF() {
  const element = document.getElementById('leskaartLijst');
  html2pdf().from(element).save();
}

fetchContent();
// Zorg dat html2pdf via <script> in HTML geladen is, niet via import

    