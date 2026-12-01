function userData(username,userloginCount,isLogin){
 this.username=username;
 this.userloginCount=userloginCount;
 this.isLogin=isLogin

 return this;
}
const user1=new userData("akash",25,true);
const user2=new userData("rohan",25,true);
console.log(user1);
console.log(user2);



