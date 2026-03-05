let arr=[
 "i want to wake up at 6am",
 "i want to eat at 1 pm",
  "i want to sleep at 10pm"
]
function display(){
    let trs="";
    for(let ind in arr){
        trs+=`
            <tr>
                <td> ${arr[ind]}</td>
                <td>
                    <button onclick="deleteTask(${ind})"> Delete</button>
                 </td>
                  <td>
                    <button onclick="editTask(${ind})"> Edit</button>
                 </td>
            </tr>
        ` 
        
     }

        let table=`
        <table border=1px>
         ${trs}</table>
        `
         console.log(table);
     let refElem=document.getElementById("ref");
        refElem.innerHTML=table;
 
 
}
display();


function deleteTask(index){
    let result=confirm("Want to delete task??");
    if(result){

    
 arr.splice(index,1);
 display();
}
}
function editTask(index){
    let task=prompt("enter task");
    if(task==null|| task.trim()===""){
        return;
    }

    arr[index]=task;
     display();



}
function addTask(){
    let textBoxElem=document.getElementById("textBox");
     let task=textBoxElem.value;
     if(task==null ||task.trim()===""){
        return;
     }
     arr.push(task);
     display();
}



