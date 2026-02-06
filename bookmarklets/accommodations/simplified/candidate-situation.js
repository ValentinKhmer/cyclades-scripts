$("#handicap1").click();
$("#donneesHandicap\\.amenagementEpreuves1").click();
$("#dateRetourMDPH").val($.datepicker.formatDate("dd/mm/yy", new Date()));
$("#etatDemande").prop("disabled", false);
$("#etatDemande").val("ACCORD_TOTAL");
majEtatRefus();
$("#typeProcedureDdeAmngt").val("S");