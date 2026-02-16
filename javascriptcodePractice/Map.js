const users = [1,2,3,4]
const result = users.map(n => n *2)
console.log(result)

const user = [
    {
     id:1, name:"Manoj", age:25
    },
    {
   id:2, name:"Seeta", age:30
    }
]

const names = user.map(userd=> userd.name)
console.log(names)

const number = [5,10,15]
const final = number.map(n=>n+1);
console.log(final)

const tech = [ "js","react"]
const uptech= tech.map(stack=>stack.toUpperCase())
console.log(uptech)

const items = [{ name:"JS"},{name:"Rect"}];
const resultmode = items.map(item => ({
    ...item,
    length:item.name.length
}))
console.log(resultmode)

const lognnames = [{name: "JS"},{name:"React"},{name:"Node"}]
const finalnames= lognnames.map(item => ({
    ...item,
    isLong: item.name.length>3
}))
console.log(finalnames)