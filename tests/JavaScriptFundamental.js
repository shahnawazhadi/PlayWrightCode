//................First Method...............
let marks=[10,20,30,40,50,3];
const even=marks.filter(mark=>mark%2==0)
    console.log("even number"+" "+even)
    const odd=marks.filter(mark=>mark%2!=0)
 console.log("odd number"+" "+odd)
 //................Second Method...............
 function check(){
    let marks=[10,20,30,40,21]
    for(let i=0;i<marks.length;i++){
    if(marks[i]%2==0){
        console.log("even"+" "+marks[i]);
    }
    else if(marks[i]%2!=0){
        
        console.log("odd"+" "+marks[i]);
    }
    }
    

}
check()

 

    

    
