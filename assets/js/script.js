// الدرس الثالث
let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#toggle-sidebar");

// تعديل الدرس 12
toggle_sidebar.addEventListener("click", () => {

     let sidebarRight = window.getComputedStyle(sidebar).right;

     if (window.innerWidth > 767) {

        if (sidebarRight == "0px") {
             sidebar.style.right = "-250px";
             content.style.marginRight = "0";
        }
        else {
            sidebar.style.right = "0";
             content.style.marginRight = "250px";
        }
     }
     else {
          if (sidebarRight == "0px") {
              sidebar.style.right = "-250px";
          }
          else {
              sidebar.style.right = "0px";
          }
     }
});

//نهاية تعديل الدرس 12
// toggle_sidebar.addEventListener("click", () => {

//     let sidebarwidth = window.getComputedStyle(sidebar).width;
//     if(sidebarwidth == "250px") {
//         sidebar.style.width = "0";

//         content.style.marginRight = "0";
//     }
//     else {
//         sidebar.style.width = "250px";

//         content.style.marginRight = "250px";
//     }
// });


// نهاية الدرس الثالث




//miue درس 11

let messagescontainer = document.getElementById('messages-container');
let messagesarea = document.getElementById('messages-area');

messagescontainer.addEventListener("click" , function(){

    messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
});






let gmailcontainer = document.getElementById('gmail-container');
let gmailarea = document.getElementById('gmail-area');

gmailcontainer.addEventListener("click" , function(){

    gmailarea.style.display = gmailarea.style.display === "block" ? "none" : "block";
});




let bellcontainer = document.getElementById('bell-container');
let bellarea = document.getElementById('bell-area');

bellcontainer.addEventListener("click" , function(){

    bellarea.style.display = bellarea.style.display === "block" ? "none" : "block";
});






let comaintcontainer = document.getElementById('comaint-container');
let comaintarea = document.getElementById('comaint-area');

comaintcontainer.addEventListener("click" , function(){

    comaintarea.style.display = comaintarea.style.display === "block" ? "none" : "block";
});






	
// new DataTable('#example');


new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend:'copy',
            text: "نسخ"
        },{
             extend:'excel',
              text: "ملف اكسل"
        },{
             extend:'pdf',
              text: "ملف بي دي اف"
        },{
             extend:'print',
              text: "طباعة"
        },
    ],
    layout: {
        topStart: 'buttons'
    }
});

