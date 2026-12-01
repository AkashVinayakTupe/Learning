let user={
    name:"akash",
    age:"25",
    email:"akash@gmail.com",

    address:{pin:"413102",address:"ghadgewadi",tal:"baramati"},
    userdata:function (username){
        console.log(username);
        
return {
    name: this.name,
    age: this.age
};    }
}
console.log(user.address.pin);

console.log(user.userdata(user.age));

