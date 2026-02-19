import {Worker} from "./worker.js";

//1 импортируйте класс Worker и создайте через конструктор пятерых работников.
let workers = [];
const worker1 = new Worker("Василий", "Васильев", "Электрик", "02-10-1980");
const worker2 = new Worker("Ангелина", "Ангельская", "Бухгалтер", "08-25-1991");
const worker3 = new Worker("Тимофей", "Тимошин", "Разнорабочий", "12-14-2001");
const worker4 = new Worker("Дмитрий", "Дмитриев", "Токарь", "10-05-1978");
const worker5 = new Worker("Елена", "Елкина", "Дизайнер", "01-26-2001");
workers.push(worker1);
workers.push(worker2);
workers.push(worker3);
workers.push(worker4);
workers.push(worker5);

//2 Как минимум для троих поменяйте ставку в день.
worker1.rateProp = 2000;
worker4.rateProp = 1500;
worker5.rateProp = 2500;

//3 Для каждого из сотрудников по 2-3 раза добавьте через метод addDays рабочие дни (попробуйте разные вариации, к примеру, добавить -2 дня или 50 дней)
worker1.addDays(2);
worker1.addDays(50);

worker2.addDays(14);
worker2.addDays(10);
worker2.addDays(9);

worker3.addDays(11);
worker3.addDays(5);

worker4.addDays(10);
worker4.addDays(9);
worker4.addDays(0);

worker5.addDays(8);
worker5.addDays(2);


//4 Выведите зарплату за текущий месяц для каждого из работников в консоль в формате «Имя Фамилия - N рублей». Для вывода имен используйте метод getFullName.
console.log("Зарплаты за текущий месяц");
workers.forEach( (worker) => {
        console.log(worker.getFullName() + " - " + worker.getSalary() + " рублей");
        //console.log(worker.getFullName() + " - отработал " + worker.daysProp );
}

)

//5 Выясните с помощью whoWorkedMore, кто из этих 5 работников отработал больше всех дней за месяц.
console.log("=====================================");
console.log( Worker.whoWorkedMore(worker1, worker2, worker3, worker4, worker5) );

//6 Выясните с помощью whoIsYounger, кто из этих 5 работников самый младший.
console.log("=====================================");
console.log("Самый младший сотрудник");
console.log( Worker.whoIsYounger(worker1, worker2, worker3, worker4, worker5) );
