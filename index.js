/*function calculateGuardPay(rate, hours){
    if(hours <= 12){
        return rate * hours;
    }else{        const regularPay = rate * 12;
        const overTimeHours = hours - 12;
        const overTimePay = overTimeHours * rate * 1.5;
        return regularPay + overTimePay;
    }else{
        return rate * hours;
    }
}
console.log(calculateGuardPay(14, 180));*/

function calculateMonthlyPay(hourlyRate, hoursPerDay, daysWorked){
    const monthlyHours = hoursPerDay * daysWorked;
    const monthlyPay = hourlyRate * monthlyHours;
    return monthlyPay;
}

const pay = calculateMonthlyPay(14, 12, 15);
console.log(pay);

const resultExport = document.getElementById("result");
resultExport.innerHTML = `Monthly PAY: ${pay} $`;

