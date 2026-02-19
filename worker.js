import {Person} from "./person.js";

export class Worker extends Person {
    #rate = 1000;
    #days = 0;

    constructor(firstName, lastName, position, birthday) {
        super(firstName, lastName);
        this.position = position;
        this.birthdayProp = birthday;
    }

    get rateProp() {
        return this.#rate;
    }

    set rateProp(value) {
        if (value > 1000) {
            this.#rate = value;
        } else {
            console.log("Rate must be not less than 1000");
        }

    }

    get daysProp() {
        return this.#days;
    }

    addDays(daysQty) {
        let days = this.#days;
        let daysInCurrentMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
        if (Number.isInteger(daysQty) && daysQty > 0) {
            days += daysQty;
            if (days <= daysInCurrentMonth) {
                this.#days = days;
                return this.#days;
            } else {
                return "Total working days is exceeded number of days in current month";
            }
        } else {
            return "Incorrect days quantity. It must be more than 0"
        }

    }

    getSalary() {
        let currentMonth = new Date().getMonth() + 1;
        let birthdayMonth = parseInt(this.birthdayProp.split('-')[0]);
        let bonusPercentage = (currentMonth === birthdayMonth) ? 10 : 0;
        return this.#days * this.#rate + (this.#days * this.#rate) * bonusPercentage / 100;

    }

    static whoWorkedMore(...workers) {
        let sortedWorkers = [];
        try {
            sortedWorkers = workers.sort((a, b) => {
                return b.#days - a.#days;
            });

        } catch (err) {
            console.log("It is unable to find correct data", err);
            return "Workers data are not correct";
        }

        let result = "";
        const size = sortedWorkers.length;
        for (let i = 0; i < size; i++) {
            result += `Больше всех отработал ${sortedWorkers[i].getFullName()} Фамилия. Количество рабочих дней - ${sortedWorkers[i].daysProp}`;
            if (i === size - 1 || sortedWorkers[i].daysProp > sortedWorkers[i + 1].daysProp) {
                return result;
            }
            result += '\n';
        }


        return result;

    }

    static whoIsYounger(...workers) {
        let ageInfo = []
        try {
            ageInfo = workers.map((worker) => {
                return {
                    name: worker.getFullName(),
                    age: worker.getAge(),
                    ageNum: parseInt(worker.getAge().split(' ')[0])
                }
            })
                .sort((a, b) => a.ageNum - b.ageNum);


        } catch (err) {
            console.log("It is unable to find correct data", err);
            return "Workers data are not correct";
        }
        let minAge = ageInfo[0].ageNum;
        let result = "";
        ageInfo.filter(item => item.ageNum === minAge)
            .forEach(item => {
                result = result  + item.name + ' ' + item.age + '\n';
            });

        return result;

    }

}


