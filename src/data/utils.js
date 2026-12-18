 export function formatAmount(amount){
    return "₹"+ amount.toLocaleString("en-IN",{
        minimumFractionDigits:2,
        maximumFractionDigits:2
    })

};

