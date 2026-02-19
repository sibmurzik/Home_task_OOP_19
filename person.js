export class Person {
    #birthday = null;

    constructor(firstName, lastName) {
        this.firstName = firstName.toString();
        this.lastName = lastName.toString();
    }

    set birthdayProp (birthday) {
        var re = /^(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])-(19|20)\d\d$/;
        if (!re.test(birthday)) {
            console.log('Birthday format is not valid , must be mm-dd-yyyy');
        }
        this.#birthday = birthday;
    }

    get birthdayProp() {
        return this.#birthday;
    }

    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    getAge() {
        let [month, day, year] = this.#birthday.split('-').map(Number);
        let today = new Date();
        let age = 0;
        if (today.getMonth() + 1 >= month && today.getDate() >= day) {
            age = today.getFullYear() - year;
        } else {
            age = today.getFullYear() - year - 1;
        }
        let str = '';
        switch (age % 10) {
            case 1:
                str = 'год';
                break;
            case 2:
            case 3:
            case 4:
                str = 'года';
                break;
            default:
                str = "лет";

        }
        return `${age} ${str}`;
    }
}

