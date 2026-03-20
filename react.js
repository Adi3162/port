const e = React.createElement;

function sendEmail(event){

event.preventDefault();

emailjs.sendForm(
"service_xxxxxx",
"template_xxxxxx",
event.target
)

.then(function(){

alert("Message sent successfully!");

});

}

function App(){

return(

React.createElement("div",null,[

React.createElement("nav",null,[

React.createElement("h2",null,"Aditya Jha"),

React.createElement("div",null,[

React.createElement("a",{href:"#about"},"About"),

React.createElement("a",{href:"#skills"},"Skills"),

React.createElement("a",{href:"#projects"},"Projects"),

React.createElement("a",{href:"#contact"},"Contact")

])

]),


React.createElement("section",{className:"hero"},[

React.createElement("img",{src:"me.jpg",className:"profile"}),

React.createElement("h1",null,"Hello I'm ",React.createElement("span",null,"Aditya Jha")),

React.createElement("p",null,"Java | Spring Boot Developer"),

React.createElement("a",{href:"resume.pdf",download:true,className:"btn"},"Download CV")

]),


React.createElement("section",{id:"about",className:"section"},[

React.createElement("h2",null,"About Me"),

React.createElement("p",null,"Computer Engineering graduate passionate about Java, Spring Boot and web development.")

]),


React.createElement("section",{id:"skills",className:"section"},[

React.createElement("h2",null,"Skills"),

React.createElement("div",{className:"skills"},[

React.createElement("div",{className:"skill"},"Java"),

React.createElement("div",{className:"skill"},"Spring Boot"),

React.createElement("div",{className:"skill"},"MySQL"),

React.createElement("div",{className:"skill"},"HTML"),

React.createElement("div",{className:"skill"},"CSS"),

React.createElement("div",{className:"skill"},"JavaScript")

])

]),


React.createElement("section",{id:"projects",className:"section"},[

React.createElement("h2",null,"Projects"),

React.createElement("p",null,"AJ Capital - Loan Management System using Spring Boot"),

React.createElement("p",null,"Campus Library Portal - Core Java Library Management")

]),


React.createElement("section",{id:"contact",className:"section"},[

React.createElement("h2",null,"Contact Me"),

React.createElement("form",{onSubmit:sendEmail},[

React.createElement("input",{type:"text",name:"name",placeholder:"Your Name"}),

React.createElement("input",{type:"tel",name:"phone",placeholder:"Mobile Number"}),

React.createElement("input",{type:"email",name:"email",placeholder:"Email"}),

React.createElement("textarea",{name:"message",placeholder:"Message"}),

React.createElement("button",{className:"btn"},"Send")

])

])

])

);

}

ReactDOM.render(

React.createElement(App),

document.getElementById("root")

);