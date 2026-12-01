


let reslovecount=new Number;
const promice=new Promise((resolve,reject)=>{

    for (let i = 0; i < 4; i++) {
       const data=fetch("https://api.github.com/users/hiteshchoudhary")
    reslovecount++;
 resolve(data);
console.log(data);

        
    }

// return data.json;ngvgvgbcb
}).then((userdata)=>{

    const username=userdata.json();
    return username;

}).then((username)=>{
console.log(username.login);

})

const promice2=new Promise((reslove,reject)=>{
    setTimeout(()=>{
  console.log("HI is this run first ");
  reslove()
    },2000)
})

promice.then(()=>{
    console.log("2 is presovel");
    
})

//uilguigliophiohjiojoijoijiojkpklgfcchgffffsxxxcxccctvfggyvfaazazargrrrrrdddddddddd

const users=fetch("https://api.github.com/users/hiteshchoudhary").then((users)=>{
// console.log(users);
return users.json();

}).then((userData)=>{
console.log(userData.id);

}).catch((error)=>{
    console.log(error);
    
})
console.log(reslovecount);
// zadasas