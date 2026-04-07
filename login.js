const prompt = require("prompt-sync")()
//Initially declare username and password
const logininfo={username:'James',password:'9182'}

//function to initiate login and loop 3 times
const createLoginTracker=(userInfo,infocheck)=>{
  let attemptCount = 1;
  while(attemptCount<=3){
    if(infocheck(userInfo)){
        console.log("Login Successful")
        return true
    }
    //infocheck(userInfo)&&console.log("Login Successful"):return true;
    console.log(`${3-attemptCount} trials remaining`)
    attemptCount++
  }
  console.log("Account locked due to too many failed login attempts")
  return false;
}

//function for logins input
const userInfo=()=>{{}
    let username= prompt("Enter your username >> ")
    let password=prompt("Enter your password >> ")
    return {username,password};
};

//function to check if username is right
const infocheck=(userInfo)=>{
    userInfo=userInfo()
    //console.log(userInfo)                    //used for debugging
    if(userInfo.username===logininfo.username){
        return userInfo.password===logininfo.password?true:false
    }
    else{return false}
}
console.log("Login status: ",createLoginTracker(userInfo,infocheck));