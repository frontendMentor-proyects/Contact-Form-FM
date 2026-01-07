const formulario = document.querySelector('form');
const Nombre = document.querySelector('#first_name');
const Apellido = document.querySelector('#last_name');
const Correo = document.querySelector('#email');
const inputRadio = document.querySelectorAll('input[type="radio"]');
const Mensaje = document.querySelector('#message');
const inputConsent = document.querySelector('#consent');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

eventListeners();

function eventListeners(){

    formulario.addEventListener('submit', formularioEnviado);

    Nombre.addEventListener('blur', ()=>validarCampo(Nombre,{required: true}));
    Apellido.addEventListener('blur', ()=>validarCampo(Apellido,{required: true}));
    Correo.addEventListener('blur', ()=>validarCampo(Correo,{required: true, regex:emailRegex, message: "Please enter a valid email address"}));
    Mensaje.addEventListener('blur', ()=>validarCampo(Mensaje,{required: true}));
    inputRadio.forEach(radio => radio.addEventListener('change', ()=>validarRadio(inputRadio)))
    //inputRadio.addEventListener('change', ()=>validarRadio(inputRadio));
    inputConsent.addEventListener('change', ()=>validarConsent(inputConsent));
}

function formularioEnviado(e){
    e.preventDefault();
    
    let isFormValid = true;

    if(!validarCampo(Nombre, {required: true})) isFormValid=false;
    if(!validarCampo(Apellido, {required:true})) isFormValid=false;
    if(!validarCampo(Correo, {required: true, regex:emailRegex, message: "Please enter a valid email address"})) isFormValid=false;
    if(!validarCampo(Mensaje, {required: true})) isFormValid=false;
    if(!validarRadio(inputRadio)) isFormValid=false;
    if(!validarConsent(inputConsent)) isFormValid=false;
    
    if(isFormValid){
        console.log('Formulario enviado correctamente...');
    }else{
        console.log('falta un campo');
    }
    
}

function validarCampo(input , options = {}){
    const container = input.parentNode;
    const value = input.value.trim();

    //requerido
    if(options.required && value === ""){
        showError(container, options.message || "This field is required");
        return false;
    }

    //regex (si existe)
    if(options.regex && !options.regex.test(value)){
        showError(container, options.message);
        return false;
    }

    clearError(container);
    return true;
}

function validarRadio(lista){
    const container = document.querySelector(".query_type");
    let isChecked = false;

    
    lista.forEach(radio =>{
        if(radio.checked){
            isChecked=true;
        }
    })

    if(!isChecked){
        showError(container, "Please select a query type");
        return false;
    }

    clearError(container);
    return isChecked;
}

function validarConsent(Checkbox){
    const container = Checkbox.parentNode.parentNode;
    const state = Checkbox.checked;
    if(!state){
        showError(container, "To submit this form, please consent to being contacted");
        return false;
    }

    clearError(container);
    return true;
}


//funciones helpers
function showError(content, message){
    content.classList.add('is-invalid');

    let error = content.querySelector("small");

    if(!error){
        error = document.createElement('SMALL');
        error.classList.add('error');
        content.appendChild(error);
    }
    
    error.textContent = message;
}

function clearError(content){
    content.classList.remove('is-invalid');

    const error = content.querySelector("small");
   if(error) error.remove();
}