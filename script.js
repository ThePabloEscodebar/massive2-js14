/* Деструктуризация массивов  */


const data = ['Pavel', 25]

const [name, age] = data /* синтаксис деструктурирующего присваивания, порядок важен */

console.log('name:', name)
console.log('age:', age)


/* цикл перебора значений массива */

/* старый метод цикла */
const letters = ['А', 'Б', 'В', 'Г', 'Д']

for (let i = 0; i < letters.length; i++) {
    console.log(letters[i])
}

/* новый метод перебора */
/* То же самое, что и ['А', 'Б', 'В', 'Г', 'Д'].forEach(...) */
letters.forEach((letter, i, array) => {
    console.log(letter, i, array)
}) /* forEach - принимает одно значение - функцию, 
которая исполняет call back, задавать можно любые значения forEach (1-3 шт), i = index */


/* Индекс в элементе массива */

const prices = [100, 200, 444, 500, 444, 777]

console.log(prices.indexOf(444)) /* можно еще осуществлять проверку наличия */

console.log(prices.indexOf(444, 3)) /* можно задать с какого индекса начнется поиск значения */

console.log(prices.lastIndexOf(444)) /* проверка с конца массива, также можно указать с какого */


/* findIndex - позволяет  */

const users = [
    {
        name: 'Pavel',
        age: 25,
        city: 'Barnaul',
    },
    {
        name: 'Pavel',
        age: 30,
        city: 'Moscow',
    },
    {
        name: 'Max',
        age: 50,
        city: 'Omsk',
    },
    {
        name: 'Bill',
        age: 27,
        city: 'Moscow',
    },
]

console.log(
    users.findIndex(({name}) => name === 'Pavel') /* поиск на прямую из объекта в массиве */
)


/* includes - метод для поиска в массиве, с выводом значения true or false */

console.log(prices.includes(500, 2)) /* нельзя искать в объектах */


/* some - проверяет объекты массивов, по условиям и выводит true or false */

console.log(
    users.some((user) => user.name === 'Pavel')
)



/* every - метод проверяет каждый объект массива*/

console.log(
    users.every((user) => user.age >= 18)
)


/* find - ищет и выводит цельный объект массива */

console.log(
    users.find((user) => user.name === 'Pavel') /* выводит первое соответствие */
)


/* filter - выводит все объекты соответствующие значению объекта */

console.log(
    users.filter((user) => user.name === 'Pavel') 
)

const filteredUsers = users.filter(({city, age}) => {
    return city === 'Moscow' || age < 45 /* проверка на город и возраст */
})

console.log(filteredUsers)


/* map - позволяет перебрать исходный массив и преобразовать его или модифицировать каждый из его 
элементов, не мутирует исходный объект, для мутации исходного массива, задавать через let и в конце
перепресвоить значение*/

const usersFormatted = users.map((user) => {
    return `${user.name}, ${user.age} лет, живет в г. ${user.city}` /* создали массив с данными из
    объекта */
})

console.log(usersFormatted)


/* reduce - перебирает все элементы массива слева направо*/

//let ageSum = 0

//for (let i = 0; i < users.length; i++) {
//    ageSum += users[i].age /* ссумируем значения age в ageSum всех объектов на каждом шаге цикла */
//}

//console.log(
//    'Средний возраст пользователей: ',
//    ageSum / users.length
//)
/* accumulator (sum) - хранит результат предыдущего вызова функции, element(user) - текущий элемент
массива, index - индекс текущего массива, array - ссылка на сам перебираемый массив  */
//const ageSum = users.reduce((sum, user, /* index, array */) => {
//    return sum + user.age /* возврат нового значения, плюсуем к начальному значению, значения age */
//}, 0) /* задает начальное значение reduce */

/* второй вариант записи */

//const ageSum = users.reduce((sum,{age}) => sum + age, 0)

/* третий вариант записи */

const ageSum = users.reduce((sum,{age}) => {
    console.log('age: ', age)

    return sum + age
}, 0)

console.log(
    'Средний возраст пользователей: ',
    ageSum / users.length
)


/* reverse - переварачивает исходный массив, мутирует исходную сущность */

const reversedUsers = users.reverse()

//const reversedUsers = [...users].reverse() запись которая не мутирует исходную сущность

console.log(
    'Массив users в обратном порядке: ',
    reversedUsers
)


/* sort - сортирует исходный массив, меняя порядок  порядок его элементов*/

const names = ['Pavel', 'Bob', 'Pop', 'Gop']
/* Изначально сортирует по алфавиту */
const sortedNames = names.sort() /* можео также как и реверс не влиять на исходную сущность [...name] */

console.log(
    'Отсортированные имена: ',
    sortedNames
)

const numbers = [8, 4, 500, 2]

const sortedNumbers = numbers.sort((a, b) =>  /* сравниваемы сущности a(8) и b(4) */
    a - b /* если число отрицательное, то ставит на первое место вычитаемое число, 
    если число положительное, то ставит на первое место уменьшаемое число, 
    если равно нулю, то равнозначное значение  */
//  b-a сортировка от большего к меньшему
)

console.log(
    'Отсортированные числа: ',
    sortedNumbers
)