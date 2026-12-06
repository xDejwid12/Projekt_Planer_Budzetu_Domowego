$(document).ready(function(){
    let operacje = [];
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

        $("#komunikat").html("<p class='text-success'>Wszystkie elementy są poprawne</p>")

        let operacja = {
            opis: opis,
            kwota: Number(kwota),
            typ: typ,
            kategoria: kategoria
        };
        operacje.push(operacja)
        wyswietl();
        // sprawdzenie pobierania w tablicy console.log(operacje);
    })

    function wyswietl(){
        $("#listaOperacji").empty();
        let wydatki = 0;
        let przychody = 0;
        let kategorieWydawania = {};

        for(let i = 0; i < operacje.length; i++){
                let kolorKwota = "";
                if(operacje[i].typ == "przychod"){
                    kolorKwota = "text-success"
                }else{
                    kolorKwota  = "text-danger"
                }
                let sprTyp = "";
                if(operacje[i].typ == "wydatek"){
                    
                    if(kategorieWydawania[operacje[i].kategoria] == undefined){
                        kategorieWydawania[operacje[i].kategoria] = 0;
                    }
                    sprTyp = "Wydatek"
                    kategorieWydawania[operacje[i].kategoria] += operacje[i].kwota;
                }else{
                    sprTyp = "Przychód"
                }
                $("#listaOperacji").append(
                    "<tr>" +
                        "<td>" + operacje[i].opis + "</td>"+
                        "<td class ='"+ kolorKwota +"'>" + operacje[i].kwota + "zł</td>"+
                        "<td>" + sprTyp + "</td>"+
                        "<td>" + operacje[i].kategoria + "</td>"+
                        "<td><button class='btn btn-danger' id='usun' data-index='" + i + "'>Usuń</button></td>"+
                    "</tr>"
                )
                if(operacje[i].typ == "przychod"){
                    przychody += operacje[i].kwota;
                }else{
                    wydatki += operacje[i].kwota;
                }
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
        for(let kategorie in kategorieWydawania){
            let procent = (kategorieWydawania[kategorie] / wydatki )* 100;
        
            $("#wszystkieKategorie").append(
                "<p>"+ kategorie + " - " + kategorieWydawania[kategorie].toFixed(2) + "zł (" + procent.toFixed(1) + " %)</p>"+
                "<div class='pasek'>"+
                    "<div class='wypelnienie' style='width: "+ procent.toFixed(1) + "%'></div>"+
                "</div>"
            )
        }
    }
    $("#listaOperacji").on("click","#usun", function(){
        let indeks = $(this).attr("data-index");
        operacje.splice(indeks, 1);

        wyswietl();
    });
    
})