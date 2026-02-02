

function showOrderForm() {
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('order-page').style.display = 'block';
}

function showLandingPage() {
    document.getElementById('order-page').style.display = 'none';
    document.getElementById('landing-page').style.display = 'block';
}


function calculateTotal() {
    
    let productPrice = 0;
    const guides = document.getElementsByName('guideType');
    for (let i = 0; i < guides.length; i++) {
        if (guides[i].checked) {
            productPrice = parseFloat(guides[i].value);
            break;
        }
    }

    
    let shippingPrice = 0;
    const shippingSelect = document.getElementById('shippingMethod');
    if (shippingSelect.value !== "") {
        shippingPrice = parseFloat(shippingSelect.value);
    }

    
    const subtotal = productPrice + shippingPrice;
    const taxRate = 0.06; // 
    const taxAmount = subtotal * taxRate;
    const total = subtotal + taxAmount;

   
    document.getElementById('displayPrice').innerText = "$" + productPrice.toFixed(2);
    document.getElementById('displayShipping').innerText = "$" + shippingPrice.toFixed(2);
    document.getElementById('displaySubtotal').innerText = "$" + subtotal.toFixed(2);
    document.getElementById('displayTax').innerText = "$" + taxAmount.toFixed(2);
    document.getElementById('displayTotal').innerText = "$" + total.toFixed(2);
}


function copyAddress() {
    const isChecked = document.getElementById('sameAsShip').checked;
    
   
    const fields = ['Name', 'Address', 'City', 'State', 'Zip'];
    
    fields.forEach(field => {
        const shipVal = document.getElementById('ship' + field).value;
        const billInput = document.getElementById('bill' + field);
        
        if (isChecked) {
            billInput.value = shipVal;
        } else {
            billInput.value = "";
        }
    });
}


function validateForm() {
    let isValid = true;
    let errorMessage = "Please correct the following:\n";

    
    const guides = document.getElementsByName('guideType');
    let guideSelected = false;
    for (let i = 0; i < guides.length; i++) {
        if (guides[i].checked) guideSelected = true;
    }
    if (!guideSelected) {
        errorMessage += "- Select an entertainment guide type.\n";
        isValid = false;
    }

    
    if (document.getElementById('shippingMethod').value === "") {
        errorMessage += "- Select a shipping method.\n";
        isValid = false;
    }


    const requiredIds = ['shipName', 'shipAddress', 'shipCity', 'shipState', 'shipZip', 'cardNumber', 'cardExp'];
    
   
    if (!document.getElementById('sameAsShip').checked) {
        requiredIds.push('billName', 'billAddress', 'billCity', 'billState', 'billZip');
    }

    requiredIds.forEach(id => {
        const el = document.getElementById(id);
        if (el.value.trim() === "") {
           
            errorMessage += "- " + id.replace(/([A-Z])/g, ' $1').trim() + " is required.\n";
            el.style.borderColor = "red"; 
            isValid = false;
        } else {
            el.style.borderColor = "#ccc"; 
        }
    });

   
    const cards = document.getElementsByName('cardType');
    let cardSelected = false;
    for (let i = 0; i < cards.length; i++) {
        if (cards[i].checked) cardSelected = true;
    }
    if (!cardSelected) {
        errorMessage += "- Select a credit card type.\n";
        isValid = false;
    }

    if (!isValid) {
        alert(errorMessage);
        return false; 
    }

    
    return true;
}