function validarFormulario(){






let nome = document.getElementById("nome").value.trim();
let email = document.getElementById("email").value.trim();



if(nome===""||email===""){

alert("Preencha todos os campos obrigatórios");
return false;


}

return true;




}