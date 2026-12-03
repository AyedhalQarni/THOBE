function calculateTotal()
{
    var white = document.getElementById("whiteQty").value;
    var cream = document.getElementById("creamQty").value;
    var navy = document.getElementById("navyQty").value;
    var gray = document.getElementById("grayQty").value;

    var subtotal = white * 160 + cream * 180 + navy * 200 + gray * 190;
    var shipping = 0;

    if (subtotal > 0)
    {
        shipping = 15;
    }

    var total = subtotal + shipping;
    document.getElementById("subtotal").innerHTML = subtotal;
    document.getElementById("shipping").innerHTML = shipping;
    document.getElementById("total").innerHTML = total;
}

function placeOrder()
{
    var name = document.getElementById("customer").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var city = document.getElementById("city").value;

    calculateTotal();
    var total = document.getElementById("total").innerHTML;

    if (name == "" || phone == "" || address == "" || city == "")
    {
        alert("Please enter your name, phone, city and address.");
    }
    else if (total == 0)
    {
        alert("Please choose at least one thobe.");
    }
    else
    {
        alert("Thank you, " + name + "! Your order total is " + total + " SAR.");
    }
}
