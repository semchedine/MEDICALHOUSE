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

            var color = document.getElementById("color").value;
            var quantity = document.getElementById("quantity").value;

            // Check if fields are selected
            if (color === "") {
                alert("Please select a color!");
                
            }

            if (quantity === "" || quantity <= 0) {
                alert("Please enter a quantity!");
                
            }

            
            alert("Order confirmed!\nColor: " + color + "\nQuantity: " + quantity);

            
        }
function Validation_infos() {

            var fname = document.getElementById("fname").value;
            var lname = document.getElementById("lname").value;
            var email = document.getElementById("email").value;
            var address = document.getElementById("address").value;
            var age = document.getElementById("age").value;
            var phone = document.getElementById("phone").value;
            var password = document.getElementById("password").value;
            var confirm = document.getElementById("confirm").value;
            var wilaya = document.getElementById("wilaya").value;
            var gender = document.querySelector('input[name="sexe"]:checked');

            // 1. Check empty fields
            if (fname === "" || lname === "" || email === "" || address === "") {
                alert("All personal fields must be filled!");
                return false;
            }

            // 2. Check age between 17 and 100
            if (age < 17 || age > 100) {
                alert("Age must be between 17 and 100!");
                return false;
            }

            // 3. Phone number: 9 or 10 digits
            var phoneRegex = /^[0-9]{9,10}$/;
            if (!phoneRegex.test(phone)) {
                alert("Phone number must be 9 or 10 digits!");
                return false;
            }

            // 4. Password validation
            if (password === "" || confirm === "") {
                alert("Password fields cannot be empty!");
                return false;
            }

            if (password.length < 8) {
                alert("Password must contain at least 8 characters!");
                return false;
            }

            if (password !== confirm) {
                alert("Passwords do not match!");
                return false;
            }

            // 5. Wilaya and Gender confirmation
            if (wilaya === "") {
                alert("Please select a Wilaya!");
                return false;
            }
            if (!gender) {
                alert("Please select your gender!");
                return false;
            }
                alert("Registration Successful!");
            return true;
        }