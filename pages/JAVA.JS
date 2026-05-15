 function Validation_login()
        {
            var email = document.getElementById("email").value;
            var password = document.getElementById("password").value;
            if (email === "" && password === "") 
                 {alert("Email and Password are EMPTY"); } 
            else if (email === "")
                 {alert("Email is EMPTY");} 
            else if (password === "") 
                 { alert("Password is EMPTY");}
        }
function Validation_order() {

            
            var quantity = document.getElementById("quantity").value;

            

            if (quantity === "" || quantity <= 0) {
                alert("Please enter a valid quantity!");
                return false;
            }

            // Confirmation message
            alert("Order confirmed!\nQuantity: " + quantity);

            return true;
        }