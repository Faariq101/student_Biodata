const user_name=document.getElementById("user_name");
    const user_adm=document.getElementById("user_adm");
    const login_button=document.getElementById("login_button");
    const result=document.getElementById("result");
  

     
    login_button.addEventListener('click', ()=>{

        let sName=user_name.value
        let sAdm=user_adm.value
        const admission=admission_numbers.includes(sAdm);
         
        if (admission){
            result.innerHTML=`${sName} with ${sAdm} you are registerd!!!`
        }else{
            alert(`${sAdm} not Found in our Record!!!`)
        }
       
    })