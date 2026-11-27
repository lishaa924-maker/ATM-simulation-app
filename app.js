
 let balance = 5000;

function withdraw(){
    let amount = document.getElementById("amount").value;

    

    if (amount <= 0 ) {
     alert("Enter a valid amount");
    }

    else if (amount > balance) {
        alert("Insufficient Balance");
    }

    else{

         balance = balance - amount;

         document.getElementById("balance").innerHTML = "Your balance id " + balance;

         alert("Withdraw Successful!");
      
    }
}


function deposit() {
    let amount = balance
    Number(document.getElementById("amount").value);

    if (amount <= 0){

        alert("Enter a valid amount");
        
        
       
    } 
    else{
          balance = balance + amount;

           document.getElementById("balance").innerHTML = 
            "Your balance is " + balance;

            alert("Deposit Successful!")


        
    }
}

