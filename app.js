const notaInput = document.getElementById("nota");
const bacsisInput = document.getElementById("bacsis");
const eroareNota = document.getElementById("eroare-nota");
const eroareBacsis = document.getElementById("eroare-bacsis");
const butonCalculeaza = document.getElementById("btn-calculeaza");
const casetaRezultat = document.getElementById("rezultat");

butonCalculeaza.addEventListener("click", () => {
    const nota = Number(notaInput.value);
    const bacsisProcent = Number(bacsisInput.value);

    
    notaInput.classList.remove("invalid");
    bacsisInput.classList.remove("invalid");
    eroareNota.textContent = "";
    eroareBacsis.textContent = "";
    casetaRezultat.classList.remove("activ");

    let esteValid = true;

    
    if (notaInput.value.trim() === "" || Number.isNaN(nota) || nota < 50 || nota > 10000) {
        notaInput.classList.add("invalid");
        eroareNota.textContent = "Nota e între 50 și 10000 lei";
        esteValid = false;
    }

    
    if (bacsisInput.value.trim() === "" || Number.isNaN(bacsisProcent) || bacsisProcent < 5 || bacsisProcent > 30) {
        bacsisInput.classList.add("invalid");
        eroareBacsis.textContent = "Bacșișul e între 5 și 30%";
        esteValid = false;
    }

     
    if (esteValid) {
        const bacsisLei = (nota * bacsisProcent) / 100;
        const totalLei = nota + bacsisLei;

        casetaRezultat.innerHTML = `
            <strong>Bacșiș: ${bacsisLei} lei · De plată: ${totalLei} lei</strong>
            <span>Mulțumim mult!</span>
        `;
        casetaRezultat.classList.add("activ");
    }
});