//Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF. 
//To find the Kenya NHIF Rate using THIS LINK: 
let basic_salary = Number(prompt('Enter basic salary'))
let benefits = Number(prompt('Enter benefits'))

let gross = calculateGrosssalary(basic_salary, benefits)
let NHIF = nhifdeduction(gross_salary)

function nhifdeduction(gross) {
    if (gross <= 5999) {
        return 150;
    }
    else if (gross <= 7999) {
        return 300;
    }
    else if (gross <= 11999) {
        return 400;
    }
    else if (gross <= 14999) {
        return 500;
    }
    else if (gross <= 19999) {
        return 600;
    }
    else if (gross <= 24999) {
        return 750;
    }
    else if (gross <= 29999) {
        return 850;
    }
    else if (gross <= 34999) {
        return 900;
    }
    else if (gross <= 39999) {
        return 950;
    }
    else if (gross <= 44999) {
        return 1000;
    }
    else if (gross <= 49999) {
        return 1100;
    }
    else if (gross <= 59999) {
        return 1200;
    }
    else if (gross <= 69999) {
        return 1300;
    }
    else if (gross <= 79999) {
        return 1400;
    }
    else if (gross <= 89999) {
        return 1500;
    }
    else if (gross <= 99999) {
        return 1600;
    }
    else {
        return 1700;
    }
}
function Salary_calculator(){
console.log("Basic Salary: " + basicSalary)
console.log("Benefits: " + benefits)
console.log("Gross Salary: " + gross)
console.log("nhif Deduction: " + nhif)
}
Salary_calculator()

//Continue with the program above, then use  the gross salary to find the NSSF. 
//To find the Kenya NSSF Rate  using 6% of the Gross Salary. BUT ONLY A MINIMUM OF 18,000 Gross Salary CAN BE USED IN NSSF. 
let nssf = nssfDeduction(gross);

function nssfDeduction(gross) {

    let pensionablePay;

    
    if (gross > 18000) {
        pensionablePay = 18000;
    } else {
        pensionablePay = gross;
    }

    
    return pensionablePay * 0.06;
}
console.log('nssfDeduction:'+nssf)
nssfDeduction()

//Continue with the same program and calculate an individual’s NHDF using:
 //i.e NHDF = gross_salary *  0.015
 let nhdf = nhdfDeduction(gross)

 function nhdfDeduction(gross) {
    return gross * 0.015;
}
console.log("nhdf Deduction: " + nhdf)
nhdfDeduction()

//Calculate the taxable income.
//i.e taxable_income = gross salary - (NSSF + NHDF + NHIF)

 let taxable = taxableIncome(gross, nssf, nhdf, nhif)
 function taxableIncome(gross, nssf, nhdf, nhif) {
    return gross - (nssf + nhdf + nhif);
}
let taxable = taxableIncome(gross, nssf, nhdf, nhif)
console.log("Taxable Income: " + taxable)
taxableIncome()
//Continue with the same program and find the person's PAYEE using the taxable income above.
//Find the Kenya PAYEE Tax Rate using THIS LINK

 let payee = calculatePAYEE(taxable)

function calculatePAYEE(taxable) {

    let payee = 0;

    if (taxable <= 24000) {
        payee = taxable * 0.10;
    } 
    else if (taxable <= 32333) {
        payee = (24000 * 0.10) + ((taxable - 24000) * 0.25);
    } 
    else {
        payee = (24000 * 0.10) +
                (8333 * 0.25) +
                ((taxable - 32333) * 0.30);
    }

    return payee;
}
calculatePAYEE()
//Continue with the same program and calculate an individual’s Net Salary using:
 //net_salary = gross_salary - (nhif + nhdf +  nssf + payee)
 let net = netSalary(gross, nhif, nhdf, nssf, payee)

 function netSalary(gross, nhif, nhdf, nssf, payee) {
    return gross - (nhif + nhdf + nssf + payee);
}
netSalary()



