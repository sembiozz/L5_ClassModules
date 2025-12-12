// index.js
import ForeignStudent from './ForeignStudent.js';

console.log('=== Демонстрация работы с ForeignStudent ===');
console.log('Создаем массив из 2 экземпляров класса ForeignStudent...\n');

const foreignStudents = [
    new ForeignStudent("Джон Смит", 20, [5, 4, 3, 5], "США"),
    new ForeignStudent("Мария Гарсия", 21, [4, 4, 5, 4, 5], "Испания")
];

console.log('Массив создан. Вызываем метод show() для каждого студента:\n');

console.log('--- Студент 1 ---');
foreignStudents[0].show();

console.log('--- Студент 2 ---');
foreignStudents[1].show();

console.log('=== Дополнительная демонстрация возможностей ===');

console.log('\nДемонстрация работы геттеров и сеттеров:');
console.log(`Имя первого студента: ${foreignStudents[0].name}`);
console.log(`Страна второго студента: ${foreignStudents[1].country}`);

foreignStudents[0].name = "Джон Джонсон";
foreignStudents[1].country = "Мексика";

console.log('\nПосле изменения через сеттеры:');
console.log(`Новое имя первого студента: ${foreignStudents[0].name}`);
console.log(`Новая страна второго студента: ${foreignStudents[1].country}`);

console.log('\n=== Демонстрация клонирования ===');
const clonedStudent = ForeignStudent.clone(foreignStudents[0]);
console.log('Создан клон первого студента:');
clonedStudent.show();

console.log(`Это один и тот же объект? ${clonedStudent === foreignStudents[0]}`);
console.log(`Имена совпадают? ${clonedStudent.name === foreignStudents[0].name}`);

console.log('\n=== Вывод информации на английском ===');
foreignStudents[0].showInEnglish();
foreignStudents[1].showInEnglish();

console.log('=== Создание студента через статичный метод ===');
const germanStudent = ForeignStudent.createFromCountry("Томас Мюллер", 22, "Германия");
germanStudent.show();

console.log('=== Добавление новой оценки ===');
foreignStudents[0].addGrade(5);
console.log('Добавлена оценка 5 первому студенту');
foreignStudents[0].show();

console.log('\n=== Все операции завершены ===');
console.log('Откройте консоль разработчика для просмотра полного вывода.');