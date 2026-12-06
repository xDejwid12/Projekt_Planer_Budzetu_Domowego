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
            kwota: kwota,
            typ: typ,
            kategoria: kategoria
        };
        operacje.push(operacja)
        wyswietl();
        // sprawdzenie pobierania w tablicy console.log(operacje);
    })

    function wyswietl(){
        $("#listaOperacji").empty();
        for(let i = 0; i < operacje.length; i++){
                let kolorKwota = "";
                if(operacje[i].typ == "przychod"){
                    kolorKwota = "text-success"
                }else{
                    kolorKwota  = "text-danger"
                }
                let sprTyp = "";
                if(operacje[i].typ == "przychod"){
                    sprTyp = "Przychód"
                }else{
                    sprTyp = "Wydatek"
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
        }
    }
    $("#listaOperacji").on("click","#usun", function(){
        let indeks = $(this).attr("data-index");
        operacje.splice(indeks, 1);

        wyswietl();
    });
    
})