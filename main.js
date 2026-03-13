
function ticketsPrice(){
    // declaration
    const administratorsFee = 50.00;
    const ticketStandardPrice = 250.00;
    let ticketCounts = document.getElementById("ticketCount").value;
    let subTotalPrice = Number(ticketCounts * ticketStandardPrice);
    let totalPrice = Number(ticketCounts * ticketStandardPrice + administratorsFee);

    // display result
    document.getElementById("subTotalPrice").value = subTotalPrice.toFixed(2)
    document.getElementById("totalPrice").value = totalPrice.toFixed(2)
}
