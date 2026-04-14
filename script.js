//finds your html form
const form=document.getElementById('salary-form');
//finds empty div
const resultDiv=document.getElementById('result');
//tells the form when its clicked
form.addEventListener('submit',function(event){
//stop the browser from refreshing
    event.preventDefault();
//finds  the input box by id from html
    const dailyRate=parseFloat(document.getElementById('dailyRate').value);
    const days=parseInt(document.getElementById('days').value);
    const username=document.getElementById('username').value || 'not provided';
    const salary=dailyRate * days;

//calculate gross salary

const grossSalary=dailyRate*days;

//apply tax based on salary

let taxRate=0;
if(grossSalary>10000 && grossSalary<=20000){
    taxRate=0.1;
}else if(grossSalary>=20000 && grossSalary<30000){
    taxRate=0.2;
}
const taxAmount=grossSalary*taxRate;
const netSalary=grossSalary-taxAmount;

//display result
document.getElementById('result').textContent="Username: "+username;
document.getElementById('result').textContent="Daily Rate: "+dailyRate;
document.getElementById('result').textContent="Day: "+days;
document.getElementById('result').textContent="GrosSalary: "+grossSalary;
document.getElementById('result').textContent="TaxAmount: "+taxAmount;
document.getElementById('result').textContent="NetSalary: "+netSalary;

resultDiv.innerHTML=html;

});