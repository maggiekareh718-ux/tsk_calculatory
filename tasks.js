//Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF. 
//To find the Kenya NHIF Rate using THIS LINK:
document.getElementById("tax_form").addEventListener('submit', function (event) {
    event.preventDefault()
    let basic_salary = Number(document.getElementById('basic_salary').value)
    let benefits = Number(document.getElementById('benefits').value)

    function calculate_gross(basic, benefits) {
        return basic + benefits
    }
    let gross_salary = calculate_gross(basic_salary, benefits)
    document.getElementById('gross').innerHTML = gross_salary


    function calculate_nhif(gross) {
        let nhif;
        if (gross <= 5999) {
            nhif = 150
        } else if (gross <= 7999) {
            nhif = 300
        } else if (gross <= 11999) {
            nhif = 400
        } else if (gross <= 14999) {
            nhif = 500
        } else if (gross <= 19999) {
            nhif = 600
        } else if (gross <= 24999) {
            nhif = 750
        } else if (gross <= 29999) {
            nhif = 850
        } else if (gross <= 34999) {
            nhif = 900
        } else if (gross <= 39999) {
            nhif = 950
        } else if (gross <= 44999) {
            nhif = 1000
        } else if (gross <= 49999) {
            nhif = 1100
        } else if (gross <= 59999) {
            nhif = 1200
        } else if (gross <= 69999) {
            nhif = 1300
        } else if (gross <= 79999) {
            nhif = 1400
        } else if (gross <= 89999) {
            nhif = 1500
        } else if (gross <= 99999) {
            nhif = 1600
        } else {
            nhif = 1700
            return nhif
        }
    }
    let nhif = calculate_nhif(gross_salary)
    document.getElementById('nhif').innerHTML = nhif

})

function calculate_nssf(gross) {
    let pensionablePay;
    if (gross > 18000) {
        pensionablePay = 18000;
    } else {
        pensionablePay = gross;
    }


    return pensionablePay * 0.06
}
let nssf = calculate_nssf(gross)
document.getElementById('nssf').innerHTML = nssf

function calculate_nhdf(gross) {
    return gross * 0.015;
}
let nhdf=calculate_nhdf(gross)
document.getElementById('nhdf').innerHTML=nhdf


function calculate_taxableIncome(gross, nssf, nhdf, nhif) {
    return gross - (nssf + nhdf + nhif);
}
let taxableIncome=calculate_taxableIncome(gross,nssf,nhdf,nhif)
document.getElementById('taxableIncome').innerHTML=taxableIncome


function calculate_PAYEE(taxable) {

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

let PAYEE=calculate_PAYEE(taxable)
document.getElementById('PAYEE').innerHTML=PAYEE

function calculate_netSalary(gross, nhif, nhdf, nssf, payee) {
    return gross - (nhif + nhdf + nssf + payee);
}
let netSalary=calculate_netSalary(gross,nhif,nhdf,nssf,payee)
document.getElementById('netSalary').innerHTML= netSalary





let basic_salary = Number(prompt('Enter basic salary'))
let benefits = Number(prompt('Enter benefits'))

let gross = Grosssalary(basic_salary, benefits)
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
function Salary_calculator() {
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
console.log('nssfDeduction:' + nssf)
nssfDeduction()

//Continue with the same program and calculate an individual’s NHDF using:
//i.e NHDF = gross_salary *  0.015
let nhdf = nhdfDeduction(gross);

function nhdfDeduction(gross) {
    return gross * 0.015;
}
console.log("nhdf Deduction: " + nhdf)
nhdfDeduction()

//Calculate the taxable income.
//i.e taxable_income = gross salary - (NSSF + NHDF + NHIF)

taxable = taxableIncome(gross, nssf, nhdf, nhif)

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



