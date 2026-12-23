// ctrl + j

function food_preparation(){
    return new Promise (function(resolve,reject){
        setTimeout(function(){
            resolve( "food is prepared")
        },4000)
    })
}

function rating(){
    console.log("please rate us on playstore")
}


async function food_order(){
    console.log("order placed successfully");
    const result=await food_preparation();
    console.log(result)
    setTimeout(function otw(){
        console.log("your order is out for delivery")
    },3000)
    setTimeout(function delivery(){
        console.log("order delivered ")},3000)
    setTimeout(rating,3000)}



food_order(food_preparation)