$(document).ready(function () {

    $("#username").focus();

    $("#name, #email, #address, #city, #zip, #shipAddress, #shipCity, #shipZip").on("blur", validateField);

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField() {
        let id = $(this).attr("id");
        let value = $(this).val().trim();
        let errorSpan = $("#err" + id);

        if (value.length === 0) {
            errorSpan.text("Required");
            return false;
        }

        if (id === "email" && !emailPattern.test(value)) {
            errorSpan.text("Invalid email format");
            return false;
        }

        if ((id === "zip" || id === "shipZip") && (isNaN(value) || value.length !== 5)) {
            errorSpan.text("Zip must be 5 numeric digits");
            return false;
        }

        errorSpan.text("");
        return true;
    }

    $("#copyAddress").on("change", function () {
        if (this.checked) {
            $("#shipAddress").val($("#address").val());
            $("#shipCity").val($("#city").val());
            $("#shipZip").val($("#zip").val());
            $("#shipState").val($("#state").val());
        }
    });

    $(".qty").on("blur", function () {
        calculateTotals();
    });

    function calculateTotals() {
        let orderTotal = 0;

        $(".qty").each(function (index) {
            let qty = parseInt($(this).val());
            if (isNaN(qty)) qty = 0;
            let price = parseFloat($("#price" + index).text().replace("$", ""));
            let total = price * qty;
            $("#total" + index).text("$" + total.toFixed(2));
            orderTotal += total;
        });

        $("#subtotal").text("$" + orderTotal.toFixed(2));

        let shipState = $("#shipState").val();
        let tax = shipState === "TX" ? orderTotal * 0.08 : 0;
        $("#tax").text("$" + tax.toFixed(2));
        orderTotal += tax;

        let shipping = 0;
        if (shipState === "TX") shipping = 5;
        else if (shipState === "CA" || shipState === "NY") shipping = 20;
        else shipping = 10;

        $("#shipping").text("$" + shipping.toFixed(2));
        orderTotal += shipping;

        $("#grandTotal").text("$" + orderTotal.toFixed(2));
    }

    $("form").on("submit", function (e) {
        let valid = true;
        $("#name, #email, #address, #city, #zip, #shipAddress, #shipCity, #shipZip").each(function () {
            if (!validateField.call(this)) valid = false;
        });
        calculateTotals();
        if (!valid) {
            alert("Fix all errors before submitting the form");
            e.preventDefault();
        }
    });

});
