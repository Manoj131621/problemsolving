const nums = [1,2,3,4,5];
const evens = nums.filter(n => n%2===0)
console.log(evens)

const users = [
    { name:"A", active:true},
    { name:"B", active:false},
    { name:"C", active:true}
]

const activeUsers = users.filter(user => user.active)

console.log(activeUsers)

// Task1
const great= [5,12,8,20]
const greatUsers = great.filter(n => n > 10)
console.log(greatUsers)
//Task 2

const adults = [ 
    {name:"A", age:15},
    {name:"B", age:22},
    {name:"C", age:18}
]

const Fadults = adults.filter(n => n.age>=18)
console.log(Fadults)

const checkName = [
    { name:"js", isLong:false},
    { name:"React", isLong:true},
    { name:"Node", isLong:true}
]

const filLong = checkName.filter(n => n.isLong===true)
console.log(filLong)