const student_girl = {
    name: "Jamie",
    age: "18",
    grades: [88 , 92, 85, 85, 90, 96, 89, 91, 93],
    average : function(){
        let totalgrades = 0;
        for (let i=0; i < this.grades.length; i++){
            totalgrades += this.grades[i];
        }
        totalgrades = totalgrades / this.grades.length;
        
        if (totalgrades >= 75 && totalgrades <= 100){
            result = "Passed";
        } else {
            result = "Failed";
        }   
        return { totalgrades: totalgrades, result: result};
    }
};

const student_boy = {
    name: "Railey",
    age: "19",
    grades: [85 , 87, 91, 85, 90 , 84, 95, 87, 92],
    average : function(){
        let totalgrades = 0;
        for (let i=0; i < this.grades.length; i++){
            totalgrades += this.grades[i];
        }
        totalgrades = totalgrades / this.grades.length;
        
        if (totalgrades >= 75 && totalgrades <= 100){
            result = "Passed";
        } else {
            result = "Failed";
        }   
        return { totalgrades: totalgrades, result: result};
    }
};

function display(student){
    let output = student.average();
    let display = document.getElementById("print");
    display.innerHTML += 
        "<p>Student: "+student.name+ "<br>" + 
        "Age: "+ student.age + "<br>" + 
        "Average: " + output.totalgrades.toFixed(2) + "<br>" + 
        "Status: " + output.result +"</p>";
}

display(student_girl);
display(student_boy);
