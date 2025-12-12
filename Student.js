console.log("Hello, World!");// Student.js
class Student {
 
    #name;
    #age;
    #grades;

    constructor(name = "Неизвестный", age = 18, grades = []) {
        this.#name = name;
        this.#age = age;
        this.#grades = grades;
    }
 
    get name() {
        return this.#name;
    }

    set name(newName) {
        if (typeof newName === 'string' && newName.trim().length > 0) {
            this.#name = newName.trim();
        } else {
            console.error('Имя должно быть непустой строкой');
        }
    }

    get age() {
        return this.#age;
    }

    set age(newAge) {
        if (typeof newAge === 'number' && newAge >= 16 && newAge <= 100) {
            this.#age = newAge;
        } else {
            console.error('Возраст должен быть числом от 16 до 100');
        }
    }

    get grades() {
        return [...this.#grades]; // Возвращаем
    }

    set grades(newGrades) {
        if (Array.isArray(newGrades) && newGrades.every(grade => typeof grade === 'number')) {
            this.#grades = [...newGrades];
        } else {
            console.error('Оценки должны быть массивом чисел');
        }
    }
 
    show() {
        console.log('=== Информация о студенте ===');
        console.log(`Имя: ${this.#name}`);
        console.log(`Возраст: ${this.#age}`);
        console.log(`Оценки: [${this.#grades.join(', ')}]`);
        console.log(`Средний балл: ${this.#calculateAverage()}`);
        console.log(`Статус: ${this.#isExcellent() ? 'Отличник' : 'Обычный студент'}`);
    }
 
    delete() {
        this.#name = null;
        this.#age = null;
        this.#grades = null;
        
        this.show = function() {
            console.error('Студент был удален');
        };
        
        this.copy = function() {
            console.error('Студент был удален');
            return null;
        };
        
        console.log('Студент удален');
    }
 
    copy() {
        return this;
    }
 
    #calculateAverage() {
        if (this.#grades.length === 0) return 0;
        const sum = this.#grades.reduce((total, grade) => total + grade, 0);
        return (sum / this.#grades.length).toFixed(2);
    }

     #isExcellent() {
        if (this.#grades.length === 0) return false;
        return this.#grades.every(grade => grade >= 4.5);
    }
 
    addGrade(grade) {
        if (typeof grade === 'number' && grade >= 2 && grade <= 5) {
            this.#grades.push(grade);
        } else {
            console.error('Оценка должна быть числом от 2 до 5');
        }
    }
 
    getAverage() {
        return this.#calculateAverage();
    }
 
    checkExcellentStatus() {
        return this.#isExcellent();
    }
 
    static clone(existingStudent) {
        if (!(existingStudent instanceof Student)) {
            throw new Error('Можно клонировать только объекты класса Student');
        }
        return new Student(
            existingStudent.name,
            existingStudent.age,
            existingStudent.grades
        );
    }
 
    static createRandomStudent(name, age) {
        const randomGrades = Array.from({length: 5}, () => Math.floor(Math.random() * 4) + 2);
        return new Student(name, age, randomGrades);
    }
}