const nums = [1,2,3];
const sums = nums.reduce((acc,curr)=>{
    return acc+curr;
},0)

console.log(sums)

const multi = [2,3,4];
const product = multi.reduce((acc,curr)=>{
    return acc*curr;
},1)
console.log(product)

const nums1 = [1,2,3,4];
const even = nums1.reduce((acc,curr)=>{
    if(curr%2===0){
        acc.push(curr)
    }
    return acc;
},[])
console.log(even)

const fruits = ["apple","banana","apple"]
const count = fruits.reduce((acc,fruit)=>{
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
},{})

console.log(count);

const str = "bananas"
const charCounts1 = str.split("").reduce((acc,curr)=>{
    acc[curr] = (acc[curr] || 0)+1;
    return acc;
},{})
console.log(charCounts1) 

const orders =[
    { category:"food",amount:100},
    { category:"food", amount:50},
    { category:"travel", amount:300}
];
 const sumByCategory = orders.reduce((acc,curr)=>{
    acc[curr.category] = (acc[orders.category]|| 0) + curr.amount;
    return acc;
 },{})

 console.log(sumByCategory)