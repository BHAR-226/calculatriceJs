let flag = false;
document.getElementById('operateur').addEventListener('change', function() {
    if (this.value !== "") {
        flag = true; 
    }
});
function calculator (){
    let val1 = document.getElementById('val1').value;
    let val2 = document.getElementById('val2').value;
    let op = document.getElementById('operateur').value;

    let result = document.getElementById('result').value;
    if (op!="")
        result = eval(val1 + op + val2);
    // result = `${result}`;
    document.getElementById('result').value = result;
    flag= false;
    document.getElementById('operateur').value = "";
    document.getElementById('val1').value="";
    document.getElementById('val2').value="";
}

function affich (bouton){
    let valeur = bouton.innerText
    let val1=document.getElementById('val1').value;
    let val2=document.getElementById('val2').value;

    if (flag == false){
            val1 = val1 + valeur;
            document.getElementById('val1').value = val1;
    }else{
            val2 = val2 + valeur;
                document.getElementById('val2').value = val2;
    }
}

function effacer(){
    document.getElementById('val1').value = "";
    document.getElementById('val2').value = "";
    document.getElementById('result').value = "";
    flag = false;
}