$(document).ready(function(){
    $("#formularz").submit(function(e){
        e.preventDefault();

        let opis = $("#opis").val().trim();
        let kwota = $("#kwota").val().trim();

        if(opis == ""){
            $("#komunikat").html("<p class='text-danger'>Podaj opis operacji!</p>");
            return;
        }
        if(kwota == "" || isNaN(kwota) || kwota <= 0){
            $("#komunikat").html("<p class='text-danger'>Podaj poprawną kwotę większą od zera!</p>");
            return;
        }

        $("#komunikat").html("<p class='text-success'>Wszystkie elementy są poprawne</p>")
    })
})