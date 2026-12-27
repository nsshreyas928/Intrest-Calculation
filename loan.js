 document.getElementById("loan-form").addEventListener("submit",function(e){
    e.preventDefault();
    document.getElementById("results").style.display="none";
    document.getElementById("loading").style.display="block";
    setTimeout(calculate,2000);
    
 });

 function calculate(){
    const amount=document.getElementById("loan_amount");
    const intrest =document.getElementById("interest_rate");
    const years =document.getElementById("years_to_pay");
    const monthlypay=document.getElementById("monthly_payment");
    const totalpay=document.getElementById("total_amount");
    const totalinterest=document.getElementById("total_interest");
    
    
    const principleamount = parseFloat(amount.value);
    const calculateintrest= parseFloat(intrest.value)/100/12;
    const calculaterepay = parseFloat(years.value)*12;
   
    const x =Math.pow(1 + calculateintrest,calculaterepay);
    const monthly =(principleamount * x * calculateintrest) / (x-1);

    if (isFinite(monthly)){
        monthlypay.value = monthly.toFixed(2);
        totalpay.value=(monthly*calculaterepay).toFixed(2);
        totalinterest.value=(monthly*calculaterepay-principleamount).toFixed(2);
        
        document.getElementById("results").style.display="block";
        document.getElementById("loading").style.display="none";
    }
    else{
        document.getElementById("loading").style.display="none";
        showAlert("Please check your numbers")
    }

    // e.preventDefault();

 }

 function showAlert(error){
    const errorDiv=document.createElement("div");

    errorDiv.className="alert alert-danger";
    errorDiv.appendChild(document.createTextNode(error));
    const card= document.querySelector(".card");
    const heading=document.querySelector(".heading");

    card.insertBefore(errorDiv, heading);
    setTimeout(()=>errorDiv.remove(),3000);
    

 }