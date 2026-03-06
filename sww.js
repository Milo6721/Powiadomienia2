self.addEventListener("notificationclick", function(event){
  event.notification.close();
  // Możesz tu dodać np. otwieranie strony po kliknięciu powiadomienia
});
