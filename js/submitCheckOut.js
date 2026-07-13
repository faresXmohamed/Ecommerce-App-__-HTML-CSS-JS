const scriptURL ="https://script.google.com/macros/s/AKfycbxZY_amE7g9gzWU7yTAeAsN4re4lyJYrzY-J1BS-WtJ6DwvbyzCl_7Oju8r06A7l7gd/exec";
let form = document.getElementById("form_contect");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    fetch(scriptURL,{
        method:"POST",
        body:new FormData(form),
    }).then((res)=>{
        setTimeout(()=>{
            localStorage.removeItem("cardProduct");
            window.location.reload();
        },500)
    }).catch((err)=> console.log("ERROR : ",err))
})