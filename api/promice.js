const promice=new Promise(function(resovle,reject){
    setTimeout(function(){
        console.log("Leraning Promicess");
        reject()
    },1000)
});

promice.then(function(){
    console.log("first promice resolved");
    
}).catch(function(){
    console.log("need to learn more");
    
})

const Callback=function (resolve,reject) {
    setTimeout(function(){
            console.log("2 promice");
    resolve()

        
    },1000)
}
new Promise (Callback).then(function(){
    console.log("2nd also run");
    
})


const promisFour=new Promise(function(resovle,reject){

    let error=false;
    if (!error) {
        resovle({username:"Akash",email:"akash@gmail.com"})
    }else{
        reject({error:"Check User name"});
    }

}).then(function(user){
    console.log(`Hello ${user.username} Wlocome To Website And Your Email Id is ${user.email}`);
    return user.username;
}).then(function(usernames){
    console.log(usernames);
    
})

.catch(function (errorMsg) {
    console.log(errorMsg);
    
})


const users= (fetch("https://jsonplaceholder.typicode.comda/users")).then((resopnce)=>{
 return resopnce.json();

}).then((data)=>{
    console.log(data);
    
}).catch((error)=>{
console.log("error");

})