let currentUser=null;


// hiện đăng nhập

function showLogin(){

document.getElementById("registerBox").style.display="none";

document.getElementById("loginBox").style.display="block";

}



// hiện đăng ký

function showRegister(){

document.getElementById("loginBox").style.display="none";

document.getElementById("registerBox").style.display="block";

}



// đăng ký

function register(){

let user=
document.getElementById("regUser").value;

let pass=
document.getElementById("regPass").value;


if(user==""||pass==""){

alert("Nhập đầy đủ thông tin");

return;

}


let data={

username:user,

password:pass,

server:null,

power:100,

fame:0

};


localStorage.setItem(
"user_"+user,
JSON.stringify(data)
);


alert("Đăng ký thành công");

showLogin();

}



// đăng nhập

function login(){

let user=
document.getElementById("loginUser").value;

let pass=
document.getElementById("loginPass").value;


let data=
localStorage.getItem("user_"+user);


if(!data){

alert("Không tồn tại tài khoản");

return;

}


data=JSON.parse(data);


if(data.password!=pass){

alert("Sai mật khẩu");

return;

}


currentUser=data;


document.getElementById("loginBox").style.display="none";

document.getElementById("serverBox").style.display="block";


}



// chọn server

function chooseServer(id){


currentUser.server=id;


localStorage.setItem(

"user_"+currentUser.username,

JSON.stringify(currentUser)

);


document.getElementById("serverBox").style.display="none";

document.getElementById("gameBox").style.display="block";


document.getElementById("welcome").innerHTML=

"Xin chào "+currentUser.username+
" - Server "+id;



}