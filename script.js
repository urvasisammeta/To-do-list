let arr = [
    { task: "I want to wake up at", time:"07:00"},
    { task: "Learning Core Java Concepts",time:"10:00"},
    { task: "Hands-on Practice on Java Programs", time:"12:00"},
    { task: "Frontend Basics Practice (HTML/CSS)", time:"18:00"},
    { task:  "Code Review and Self-Assessment", time:"21:00"}
   
];
function display() {
    let trs = "";
    for (let ind in arr) {
        trs += `
        <tr>
        <td>${arr[ind].task}</td>
        <td>${arr[ind].time}</td>
        <td>
        <button onclick="deleterow(${ind})">Delete</button>
        <button onclick="edit(${ind});"  type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">Edit</button>

        </td>
        </tr>
        `
    }
    let table = `
    <table border="1px">
    <tr>
    <th>task</th>
    <th>time</th>
    </tr>
    ${trs}
    </table>
    `
    let refElem = document.getElementById("ref");
    refElem.innerHTML = table;


}
display();

function deleterow(ind){
    let isConfirm= confirm("Are you sure you want to delete this..");

    if(!isConfirm)
    {
        return ;
    }

    arr.splice(ind,1);
    display();
   
}
function addTask(e){

    e.preventDefault();
    let allForms=document.forms;
    let myFormElem=allForms.myForm;
    let taskTextBoxElem=myFormElem.task;
    let timeTextBoxElem=myFormElem.time;
    // validations
    if(taskTextBoxElem.value.trim()==""||timeTextBoxElem.value.trim()==""){
        alert("please fill all the details");
        return;
    }
   
    let obj={
        task:taskTextBoxElem.value,
        time:timeTextBoxElem.value
    }
    arr.push(obj);
    display();


}
let editTaskTextBoxElem=document.getElementById("editTaskTextBox")
let editTimeTextBoxElem=document.getElementById("editTimeTextBox")
let editIndex=0;
function edit(i){
    editIndex=i;
    console.log(arr[i]);
    editTaskTextBoxElem.value=arr[i].task;
    editTimeTextBoxElem.value=arr[i].time;
}


function save(){
    let obj={
        task:editTaskTextBoxElem.value,
        time:editTimeTextBoxElem.value,
    }
    arr[editIndex]=obj;
    display();
}




