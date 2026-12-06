
$(document).ready(function(){
    let operacje = [];
    let edytaIndeksowa = -1;

    $("#formularz").submit(function(e){
        e.preventDefault();

        let opis = $("#opis").val().trim();
        let kwota = $("#kwota").val().trim();
        let typ = $("#typ").val();
        let kategoria = $("#kategoria").val();

        if(opis == ""){
            $("#komunikat").html("<p class='text-danger'>Podaj opis operacji!</p>");
            return;
        }

        if(kwota == "" || isNaN(kwota) || kwota <= 0){
            $("#komunikat").html("<p class='text-danger'>Podaj poprawną kwotę większą od zera!</p>");
            return;
        }

        if(kwota.split(".")[1] != undefined && kwota.split(".")[1].length > 2){
            $("#komunikat").html("<p class='text-danger'>Kwota może mieć maksymalnie 2 miejsca po przecinku!</p>");
            return;
        }

        $("#komunikat").html("<p class='text-success'>Wszystkie elementy są poprawne</p>");

        let operacja = {
            opis: opis,
            kwota: Number(kwota),
            typ: typ,
            kategoria: kategoria
        };

        if(edytaIndeksowa == -1){
            operacje.push(operacja);
            zapiszTO();
        }else{
            operacje[edytaIndeksowa] = operacja;
            edytaIndeksowa = -1;
            zapiszTO();

            $("#formularz button[type='submit']").text("Dodaj operację");
            $("#komunikat").html("<p class='text-success'>Zmiany wprowadzone poprawnie</p>");
            
        }
        $("#formularz")[0].reset();
        wyswietl();

        // sprawdzenie pobierania w tablicy console.log(operacje);
    });

    function wyswietl(){
        $("#listaOperacji").empty();

        let typFiltr = $("#filtrujTyp").val();
        let katFiltr = $("#filtrujKategorie").val();
        let sort = $("#sortowanko").val();

        let wydatki = 0;
        let przychody = 0;
        let kategorieWydawania = {};
        let wyswietlOper = [];

        for(let i = 0; i < operacje.length; i++){
            if(operacje[i].typ == "przychod"){
                przychody += operacje[i].kwota;
            }else{
                wydatki += operacje[i].kwota;

                if(kategorieWydawania[operacje[i].kategoria] == undefined){
                    kategorieWydawania[operacje[i].kategoria] = 0;
                }

                kategorieWydawania[operacje[i].kategoria] += operacje[i].kwota;
            }
        }

        for(let i = 0; i < operacje.length; i++){
            if((typFiltr == "wszystkie" || operacje[i].typ == typFiltr) &&
               (katFiltr == "wszystkie" || operacje[i].kategoria == katFiltr)){
                wyswietlOper.push(operacje[i]);
            }
        }

        if(sort == "rosnaco"){
            wyswietlOper.sort(function(a,b){
                return a.kwota - b.kwota;
            });
        }else if(sort == "malejaco"){
            wyswietlOper.sort(function(a,b){
                return b.kwota - a.kwota;
            });
        }

        for(let i = 0; i < wyswietlOper.length; i++){

            let kolorKwota = "";

            if(wyswietlOper[i].typ == "przychod"){
                kolorKwota = "text-success";
            }else{
                kolorKwota = "text-danger";
            }

            let sprTyp = "";

            if(wyswietlOper[i].typ == "wydatek"){
                sprTyp = "Wydatek";
            }else{
                sprTyp = "Przychód";
            }

            let indeks = operacje.indexOf(wyswietlOper[i]);

            $("#listaOperacji").append(
                "<tr>" +
                    "<td>" + wyswietlOper[i].opis + "</td>"+
                    "<td class ='"+ kolorKwota +"'>" + wyswietlOper[i].kwota + "zł</td>"+
                    "<td>" + sprTyp + "</td>"+
                    "<td>" + wyswietlOper[i].kategoria + "</td>"+
                    "<td>"+
                    "<button class='btn btn-warning' id='edyta' data-index='" + indeks + "'>Edytuj</button>"+
                    "<button class='btn btn-danger' id='usun' data-index='" + indeks + "'>Usuń</button>"+
                    "</td>"+
                "</tr>"
            );
        }

        let saldo = przychody - wydatki;

        $("#przychodyLacznie").text(przychody.toFixed(2)+ "zł");
        $("#wydatkiLacznie").text(wydatki.toFixed(2)+ "zł");
        $("#saldoOgolem").text(saldo.toFixed(2)+ "zł");

        if(saldo >= 0){
            $("#saldoOgolem").removeClass("text-danger");
            $("#saldoOgolem").addClass("text-success");
        }else{
            $("#saldoOgolem").removeClass("text-success");
            $("#saldoOgolem").addClass("text-danger");
        }

        $("#wszystkieKategorie").empty();
        $("#glownyPasior").empty();

        let kolory = {
            spozywcze: "#ffc107",
            dojazdy: "#0d6efd",
            rozrywka: "#6f42c1",
            rachunki: "#dc3545",
            wynagrodzenie: "#198754",
            przyjemnosci: "#e83e8c",
            inne: "#6c757d"
        };

        for(let kategorie in kategorieWydawania){
            let procent = (kategorieWydawania[kategorie] / wydatki) * 100;
            let kolor = kolory[kategorie] || "#6c757d";

            $("#glownyPasior").append(
                "<div style='width: "+ procent + "%; height: 20px; background-color: " + kolor +";'></div>"
            );

            $("#wszystkieKategorie").append(
                "<p>"+ kategorie + " - " + kategorieWydawania[kategorie].toFixed(2) + "zł (" + procent.toFixed(1) + " %)</p>"+
                "<div class='pasek'>"+
                    "<div class='wypelnienie' style='width: "+ procent.toFixed(1) + "%; background-color: " + kolor +";'></div>"+
                "</div>"
            );
        }
    }
    $("#filtrujTyp, #filtrujKategorie, #sortowanko").change(function(){
        wyswietl();
    });
    $("#listaOperacji").on("click", "#usun", function(){
        let indeks = $(this).attr("data-index");

        operacje.splice(indeks, 1);
        zapiszTO();

        wyswietl();
    });
    $("#listaOperacji").on("click","#edyta",function(){
        let indeks = $(this).attr("data-index");

        $("#opis").val(operacje[indeks].opis);
        $("#kwota").val(operacje[indeks].kwota);
        $("#typ").val(operacje[indeks].typ);
        $("#kategoria").val(operacje[indeks].kategoria);

        edytaIndeksowa = indeks;
        
        $("#formularz button[type='submit']").text("Zapisz zmiany");
        
    })
    function zapiszTO(){
        localStorage.setItem("operacje",JSON.stringify(operacje));
    }
    function powrut(){
        let zapiski = localStorage.getItem("operacje");

        if(zapiski != null){
            operacje = JSON.parse(zapiski);
        }
    }
    powrut();
    wyswietl();
});
