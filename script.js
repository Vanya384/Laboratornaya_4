//ДЛЯ РЕШЕНИЯ ИСПОЛЬЗУЕМ ДВА СПОСОБА 1 - ЦИКЛЫ 2 - МЕТОДЫ МАССИВОВ

/**
 * Creates an array of integers from the specified start to end (inclusive).
 *
 * @param {number} start - The first number of an array.
 * @param {number} end - The last number of an array.
 * @return {number[]} - An array of integers.
 *
 * @example
 *    getIntervalArray(1, 5)  => [ 1, 2, 3, 4, 5 ]
 *    getIntervalArray(-2, 2)  => [ -2, -1, 0, 1, 2 ]
 *    getIntervalArray(0, 100) => [ 0, 1, 2, ..., 100 ]
 *    getIntervalArray(3, 3) => [ 3 ]
 */
function getIntervalArray(number_1, number_2) {
    let i;
    let end;
    let counter = 0;
    if (number_1 >= number_2) {
        i = number_2;
        end = number_1;
    } else {
        i = number_1;
        end = number_2;
    }
    let array = [];

    for (i; i < end + 1; ++i) {
        array[counter++] = i;
    }

    return array;
}

function getIntervalArrayMethod(start, end) {
    const length = end - start + 1;
    return new Array(length).fill(0).map(function(item, index) {
        return start + index;
    });
}

/**
 * Returns a new array where each element is the sum of the corresponding elements
 * from two arrays. Arrays can have different lengths.
 *
 * @param {number[]} arr1 - The first array.
 * @param {number[]} arr2 - The second array.
 * @return {number[]} - An array containing the sum of corresponding elements.
 *
 * @example
 *    sumArrays([1, 2, 3], [4, 5, 6]) => [5, 7, 9]
 *    sumArrays([10, 20, 30], [5, 10, 15]) => [15, 30, 45]
 *    sumArrays([-1, 0, 1], [1, 2, 3, 4]) => [0, 2, 4, 4]
 */
function sumArrays(array1, array2) {
    const max = Math.max(array1.length, array2.length);
    let result_arr = [];
    for (let i = 0; i < max; ++i) {
        result_arr[i] = (array1[i] || 0) + (array2[i] || 0) //метод || в данном случае вернет 0 если значение элемента будет underfined
    }
    return result_arr;
}

function sumArraysMethod(array1, array2) {
    const maxLength = Math.max(array1.length, array2.length);
    return new Array(maxLength).fill(0).map(function(item, index) {
        const num1 = array1[index] || 0;
        const num2 = array2[index] || 0;
        return num1 + num2;
    });
}

/**
 * Returns an index of the specified element in array or -1 if element is not found.
 *
 * @param {any[]} arr - The input array.
 * @param {any} value - Element to search.
 * @return {number} - An index of the specified element.
 *
 * @example
 *    findElement(['Ace', 10, true], 10) => 1
 *    findElement(['Array', 'Number', 'string'], 'Date') => -1
 *    findElement([0, 1, 2, 3, 4, 5], 5) => 5
 */
function findElement(array, value) {
    for (let i = 0; i < array.length; ++i) {
        if (array[i] === value) {
            return i;
        }
    }
    return -1;
}

function findElementMethod(array, value) {
    return array.indexOf(value);
}

/**
 * Returns a number of all occurrences of the specified item in an array.
 *
 * @param {any[]} arr - The input array.
 * @param {any} item - Element to search.
 * @return {number} - Number of found items.
 *
 * @example
 *    findAllOccurrences([ 0, 0, 1, 1, 1, 2 ], 1) => 3
 *    findAllOccurrences([ 1, 2, 3, 4, 5 ], 0) => 0
 *    findAllOccurrences([ 'a','b','c','c' ], 'c') => 2
 *    findAllOccurrences([ null, undefined, null ], null) => 2
 *    findAllOccurrences([ true, 0, 1, 'true' ], true) => 1
 */
function findAllOccurrences(array, value) {
    let counter = 0;
    for (let i = 0; i < array.length; ++i) {
        if (array[i] === value) {
            ++counter;
        }
    }
    return counter;
}

function findAllOccurrencesMethod(arr, item) {
    const filtered = arr.filter(function(element) {
        return element === item;
    });
    return filtered.length;
}

/**
 * Removes falsy values from the specified array.
 * Falsy values: false, null, 0, "", undefined, and NaN.
 *
 * @param {any[]} arr - The input array.
 * @return {any[]} - The array without falsy values.
 *
 * @example
 *    removeFalsyValues([ 0, false, 'cat', NaN, true, '' ]) => [ 'cat', true ]
 *    removeFalsyValues([ 1, 2, 3, 4, 5, 'false' ]) => [ 1, 2, 3, 4, 5, 'false' ]
 *    removeFalsyValues([ false, 0, NaN, '', undefined ]) => [ ]
 */
function removeFalsyValues(array) {
    let array_2 = [];
    let index = 0;
    for (let i = 0; i < array.length; ++i) {
        if (array[i]) {
            array_2[index++] = array[i];
        }
    }
    return array_2;
}

function removeFalsyValuesMethod(arr) {
    return arr.filter(function(element) {
        return Boolean(element);
    });
}

/**
 * Returns an array containing the lengths of each string in a specified array of strings.
 *
 * @param {string[]} arr - The input array.
 * @return {number[]} - The array of string lengths.
 *
 * @example
 *    getStringsLength([ '', 'a', 'bc', 'def', 'ghij' ]) => [ 0, 1, 2, 3, 4 ]
 *    getStringsLength([ 'angular', 'react', 'ember' ]) => [ 7, 5, 5 ]
 */
function getStringsLength(array) {
    let array_2 = [];
    for (let i = 0; i < array.length; ++i) {
        if (typeof(array[i]) !== 'string') {
            console.log("Ошибка,есть нестрочные элементы")
            return -1;
        }
        array_2[i] = array[i].length;
    }
    return array_2;
}

function getStringsLengthMethod(array) {
    return array.map(function(string) {
        return string.length;
    });
}

/**
 * Returns the average of all items in the specified array of numbers.
 * The result should be rounded to two decimal places.
 *
 * @param {number[]} arr - The input array
 * @return {number} - The average of all items
 *
 * @example
 *   getAverage([]) => 0
 *   getAverage([ 1, 2, 3 ]) => 2
 *   getAverage([ -1, 1, -1, 1 ]) => 0
 *   getAverage([ 1, 10, 100, 1000 ])  => 277,75
 *   getAverage([ 2, 3, 3 ])  => 2,67
 */
function getAverage(array) {
    if (array.length === 0) {
        return 0;
    }
    let sum = 0;
    for (let i = 0; i < array.length; ++i) {
        sum += array[i];
    }
    return Math.round((sum / array.length) * 100) / 100 //округляем до двух знаков после запятой
}

function getAverageMethod(array) {
    if (array.length === 0) {
        return 0;
    }
    let sum = 0;
    array.forEach(function(num) {
        sum += num;
    });
    return Math.round((sum / array.length) * 100) / 100;
}

/**
 * Checks if all strings in an array have the same length.
 *
 * @param {string[]} arr - The array of strings to be checked.
 * @return {boolean} - True if all strings have the same length, false otherwise.
 *
 * @example
 *    isSameLength(['orange', 'banana', 'cherry']) => true
 *    isSameLength(['cat', 'dog', 'elephant']) => false
 */
function isSameLength(array) {
    for (let i = 0; i < array.length - 1; ++i) {
        if (array[i].length !== array[i + 1].length) {
            return false;
        }
    }
    return true;
}

function isSameLengthMethod(array) {
    return array.every(function(string) {
        return string.length === array[0].length;
    });
}

/**
 * Checks if there are elements in the array where the value is equal to its index.
 *
 * @param {number[]} arr - The array of elements to be checked.
 * @return {boolean} - True if there are elements with value equal to their index, false otherwise.
 *
 * @example
 *    isValueEqualsIndex([0, 1, 2, 3, 4]) => true
 *    isValueEqualsIndex([2, 1, 0, 4, 5]) => true
 *    isValueEqualsIndex([10, 20, 30, 40, 50]) => false
 */
function isValueEqualsIndex(array) {
    for (let i = 0; i < array.length; ++i) {
        if (array[i] === i) {
            return true;
        }
    }
    return false;
}

function isValueEqualsIndexMethod(array) {
    return array.some(function(val, index) {
        return val === index;
    });
}
/**
 * Inserts the item into specified array at specified index.
 *
 * @param {any[]} arr - The input array.
 * @param {any} item - The item to insert.
 * @param {number} index - Specified index.
 * @return {any[]}
 *
 * @example
 *    insertItem([ 1, 3, 4, 5 ], 2, 1)  => [ 1, 2, 3, 4, 5 ]
 *    insertItem([ 1, 'b', 'c'], 'x', 0) => [ 'x', 1, 'b', 'c' ]
 */
function insertItem(array, value, number) {
    if (number < 0 || number > array.length) {
        console.log("Ошибка");
        return -1;
    }
    let array_2 = [];
    for (let i = 0; i < number; ++i) {
        array_2[i] = array[i];
    }
    array_2[number] = value;
    for (let j = number + 1; j < array.length + 1; ++j) {
        array_2[j] = array[j - 1];
    }
    return array_2;
}

function insertItemMethod(array, item, index) {
    const result = array.slice();
    result.splice(index, 0, item);
    return result;
}

/**
 * Returns the n first items of the specified array.
 *
 * @param {any[]} arr - The input array.
 * @param {number} n - Number of items.
 * @return {any[]}
 *
 * @example
 *    getHead([ 1, 3, 4, 5 ], 2) => [ 1, 3 ]
 *    getHead([ 'a', 'b', 'c', 'd'], 3) => [ 'a', 'b', 'c' ]
 *    getHead([ 'a', 'b', 'c', 'd'], 0) => []
 */
function getHead(array, n) {
    if (n === 0) {
        return [];
    }
    if (n < 1 || n > array.length) {
        console.log("Ошибка");
        return;
    }
    let array_2 = [];
    for (let i = 0; i < n; ++i) {
        array_2[i] = array[i];
    }
    return array_2;
}

function getHeadMethod(array, number) {
    return array.slice(0, number);
}

/**
 * Returns the n last items of the specified array.
 *
 * @param {any[]} arr - The input array.
 * @param {number} n - Number of items.
 * @return {any[]}
 *
 * @example
 *    getTail([ 1, 3, 4, 5 ], 2) => [ 4, 5 ]
 *    getTail([ 'a', 'b', 'c', 'd'], 3) => [ 'b', 'c', 'd' ]
 *    getTail([ 'a', 'b', 'c', 'd'], 0) => []
 */
function getTail(array, number) {
    if (number === 0) {
        return [];
    }
    if (number > array.length) {
        console.log("Ошибка");
        return;
    }

    let array_2 = [];
    let index = 0;
    for (let i = array.length - number; i < array.length; ++i) {
        array_2[index++] = array[i];
    }
    return array_2;
}

function getTailMethod(array, number) {
    if (number === 0) {
        return [];
    }
    return array.slice(-number);
}

/**
 * Returns the doubled array - elements of the specified array
 * are repeated twice using original order.
 *
 * @param {any[]} arr - The input array.
 * @return {any[]} - The doubled array.
 *
 * @example
 *    doubleArray(['Ace', 10, true])  => ['Ace', 10, true, 'Ace', 10, true]
 *    doubleArray([0, 1, 2, 3, 4, 5]) => [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]
 *    doubleArray([]) => []
 */
function doubleArray(array) {
    let array_2 = [];
    let len = array.length;
    for (let i = 0; i < len; ++i) {
        array_2[i] = array[i];
        array_2[len + i] = array[i];
    }
    return array_2;
}

function doubleArrayMethod(arr) {
    return arr.concat(arr);
}

/**
 * Concatenates all elements from specified array into single string with ',' delimiter.
 *
 * @param {any[]} arr - The input array.
 * @return {string} - The concatenated string.
 *
 * @example
 *    toStringList([0, false, 'cat', NaN, true, '']) => '0,false,cat,NaN,true,'
 *    toStringList([1, 2, 3, 4, 5]) => '1,2,3,4,5'
 *    toStringList(['rock', 'paper', 'scissors']) => 'rock,paper,scissors'
 */
function toStringList(array) {
    let string = '';
    for (let i = 0; i < array.length; ++i) {
        string += String(array[i]);
        if (i != array.length - 1) {
            string += ',';
        }
    }
    return string;
}

function toStringListMethod(array) {
    return array.join(',');
}

/**
 * Returns array containing only unique values from the specified array.
 *
 * @param {any[]} arr - The input array.
 * @return {any[]} - The array with unique values.
 *
 * @example
 *   distinct([ 1, 2, 3, 3, 2, 1 ]) => [ 1, 2, 3 ]
 *   distinct([ 'a', 'a', 'a', 'a' ])  => [ 'a' ]
 *   distinct([ 1, 1, 2, 2, 3, 3, 4, 4]) => [ 1, 2, 3, 4]
 *   distinct([]) => []
 */
function distinct(array) {
    let result = [];
    for (let i = 0; i < array.length; ++i) {
        let isDuplicate = false;
        for (let j = 0; j < result.length; ++j) {
            if (array[i] === result[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            result[result.length] = array[i];
        }
    }
    return result;
}

function distinctMethod(array) {
    return [...new Set(array)] //метод для возврата уникальных значений
}

/**
 * Creates an n-dimensional array and fills it with zeros.
 *
 * @param {number} n - Depth of outter array (n > 0).
 * @param {number} size - Length of all arrays (size > 0).
 * @return {any[]} - The n-dimensional array filled with zeros.
 *
 * @example
 *    createNDimensionalArray(2, 3) => [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
 *    createNDimensionalArray(3, 2) => [[[0, 0], [0, 0]], [[0, 0], [0, 0]]]
 *    createNDimensionalArray(4, 2) => [[[[0, 0], [0, 0]], [[0, 0], [0, 0]]], [[[0, 0], [0, 0]], [[0, 0], [0, 0]]]]
 *    createNDimensionalArray(1, 1) => [0]
 */
function createNDimensionalArray(number, size) {
    const result = [];

    if (number === 1) {

        for (let i = 0; i < size; ++i) {
            result[i] = 0;
        }

        return result;
    }

    for (let j = 0; j < size; ++j) {
        result[j] = createNDimensionalArray(number - 1, size);
    }

    return result;
}

function createNDimensionalArrayMethod(number, size) {
    if (number === 1) {
        return new Array(size).fill(0);
    }
    return new Array(size).fill(0).map(function() {
        return createNDimensionalArrayMethod(number - 1, size);
    });
}

/**
 * Flattens a nested array into a single-level array.
 *
 * @param {any[]} nestedArray - The nested array to be flattened.
 * @return {any[]} - A single-level array.
 *
 * @example
 *    flattenArray([1, [2, [3, 4], 5], 6]) => [1, 2, 3, 4, 5, 6]
 *    flattenArray(['a', ['b', ['c', 'd'], 'e'], 'f']) => ['a', 'b', 'c', 'd', 'e', 'f']
 *    flattenArray([1, 2, 3, 4]) => [1, 2, 3, 4]
 */
function flattenArray(nestedArray) {
    const result = [];
    let index = 0;

    for (let i = 0; i < nestedArray.length; ++i) {

        if (Array.isArray(nestedArray[i])) {
            const flatSubArray = flattenArray(nestedArray[i]);
            for (let j = 0; j < flatSubArray.length; ++j) {
                result[index++] = flatSubArray[j];
            }
        }

        else {
            result[index++] = nestedArray[i];
        }
    }

    return result;
}

function flattenArrayMethod(nestedArray) {
    return nestedArray.flat(Infinity);
}

/**
 * Inserts the item into specified array at specified index.
 *
 * @param {any[]} arr - The input array.
 * @param {any} item - The item to insert.
 * @param {number} index - Specified index.
 * @return {any[]}
 *
 * @example
 *    insertItem([ 1, 3, 4, 5 ], 2, 1)  => [ 1, 2, 3, 4, 5 ]
 *    insertItem([ 1, 'b', 'c'], 'x', 0) => [ 'x', 1, 'b', 'c' ]
 */
function insertItem(array, value, number) {
    if (number < 0 || number > array.length) {
        console.log("Ошибка");
        return -1;
    }
    let array_2 = [];
    for (let i = 0; i < number; ++i) {
        array_2[i] = array[i];
    }
    array_2[number] = value;
    for (let j = number + 1; j < array.length + 1; ++j) {
        array_2[j] = array[j - 1];
    }
    return array_2;
}

function insertItemMethod(array, item, index) {
    const result = array.slice();
    result.splice(index, 0, item);
    return result;
}

/**
 * Returns the n first items of the specified array.
 *
 * @param {any[]} arr - The input array.
 * @param {number} n - Number of items.
 * @return {any[]}
 *
 * @example
 *    getHead([ 1, 3, 4, 5 ], 2) => [ 1, 3 ]
 *    getHead([ 'a', 'b', 'c', 'd'], 3) => [ 'a', 'b', 'c' ]
 *    getHead([ 'a', 'b', 'c', 'd'], 0) => []
 */
function getHead(array, number) {
    if (number === 0) {
        return [];
    }
    if (number < 1 || n > array.length) {
        console.log("Ошибка");
        return;
    }
    let array_2 = [];
    for (let i = 0; i < n; ++i) {
        array_2[i] = array[i];
    }
    return array_2;
}

function getHeadMethod(array, number) {
    return array.slice(0, number);
}

/**
 * Returns the n last items of the specified array.
 *
 * @param {any[]} arr - The input array.
 * @param {number} n - Number of items.
 * @return {any[]}
 *
 * @example
 *    getTail([ 1, 3, 4, 5 ], 2) => [ 4, 5 ]
 *    getTail([ 'a', 'b', 'c', 'd'], 3) => [ 'b', 'c', 'd' ]
 *    getTail([ 'a', 'b', 'c', 'd'], 0) => []
 */
function getTail(array, number) {
    if (number === 0) {
        return [];
    }
    if (number > array.length) {
        console.log("Ошибка");
        return;
    }

    let array_2 = [];
    let index = 0;
    for (let i = array.length - number; i < array.length; ++i) {
        array_2[index++] = array[i];
    }
    return array_2;
}

function getTailMethod(array, number) {
    if (number === 0) {
        return [];
    }
    return array.slice(-number);
}

/**
 * Returns the doubled array - elements of the specified array
 * are repeated twice using original order.
 *
 * @param {any[]} arr - The input array.
 * @return {any[]} - The doubled array.
 *
 * @example
 *    doubleArray(['Ace', 10, true])  => ['Ace', 10, true, 'Ace', 10, true]
 *    doubleArray([0, 1, 2, 3, 4, 5]) => [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]
 *    doubleArray([]) => []
 */
function doubleArray(array) {
    let array_2 = [];
    let len = array.length;
    for (let i = 0; i < len; ++i) {
        array_2[i] = array[i];
        array_2[len + i] = array[i];
    }
    return array_2;
}

function doubleArrayMethod(arr) {
    return arr.concat(arr);
}

/**
 * Concatenates all elements from specified array into single string with ',' delimiter.
 *
 * @param {any[]} arr - The input array.
 * @return {string} - The concatenated string.
 *
 * @example
 *    toStringList([0, false, 'cat', NaN, true, '']) => '0,false,cat,NaN,true,'
 *    toStringList([1, 2, 3, 4, 5]) => '1,2,3,4,5'
 *    toStringList(['rock', 'paper', 'scissors']) => 'rock,paper,scissors'
 */
function toStringList(array) {
    let str = '';
    for (let i = 0; i < array.length; ++i) {
        str += String(array[i]);
        if (i != array.length - 1) {
            str += ',';
        }
    }
    return str;
}

function toStringListMethod(arr) {
    return arr.join(',');
}

/**
 * Returns array containing only unique values from the specified array.
 *
 * @param {any[]} arr - The input array.
 * @return {any[]} - The array with unique values.
 *
 * @example
 *   distinct([ 1, 2, 3, 3, 2, 1 ]) => [ 1, 2, 3 ]
 *   distinct([ 'a', 'a', 'a', 'a' ])  => [ 'a' ]
 *   distinct([ 1, 1, 2, 2, 3, 3, 4, 4]) => [ 1, 2, 3, 4]
 *   distinct([]) => []
 */
function distinct(array) {
    let result = [];
    for (let i = 0; i < array.length; ++i) {
        let isDuplicate = false;
        for (let j = 0; j < result.length; ++j) {
            if (array[i] === result[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            result[result.length] = array[i];
        }
    }
    return result;
}

function distinctMethod(array) {
    return [...new Set(array)] //метод для возврата уникальных значений
}

/**
 * Creates an n-dimensional array and fills it with zeros.
 *
 * @param {number} n - Depth of outter array (n > 0).
 * @param {number} size - Length of all arrays (size > 0).
 * @return {any[]} - The n-dimensional array filled with zeros.
 *
 * @example
 *    createNDimensionalArray(2, 3) => [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
 *    createNDimensionalArray(3, 2) => [[[0, 0], [0, 0]], [[0, 0], [0, 0]]]
 *    createNDimensionalArray(4, 2) => [[[[0, 0], [0, 0]], [[0, 0], [0, 0]]], [[[0, 0], [0, 0]], [[0, 0], [0, 0]]]]
 *    createNDimensionalArray(1, 1) => [0]
 */
function createNDimensionalArray(number, size) {
    const result = [];

    if (number === 1) {

        for (let i = 0; i < size; ++i) {
            result[i] = 0;
        }

        return result;
    }

    for (let j = 0; j < size; ++j) {
        result[j] = createNDimensionalArray(number - 1, size);
    }

    return result;
}

function createNDimensionalArrayMethod(number, size) {
    if (number === 1) {
        return new Array(size).fill(0);
    }
    return new Array(size).fill(0).map(function() {
        return createNDimensionalArrayMethod(number - 1, size);
    });
}

/**
 * Flattens a nested array into a single-level array.
 *
 * @param {any[]} nestedArray - The nested array to be flattened.
 * @return {any[]} - A single-level array.
 *
 * @example
 *    flattenArray([1, [2, [3, 4], 5], 6]) => [1, 2, 3, 4, 5, 6]
 *    flattenArray(['a', ['b', ['c', 'd'], 'e'], 'f']) => ['a', 'b', 'c', 'd', 'e', 'f']
 *    flattenArray([1, 2, 3, 4]) => [1, 2, 3, 4]
 */
function flattenArray(nestedArray) {
    const result = [];
    let index = 0;

    for (let i = 0; i < nestedArray.length; ++i) {

        if (Array.isArray(nestedArray[i])) {
            const flatSubArray = flattenArray(nestedArray[i]);
            for (let j = 0; j < flatSubArray.length; ++j) {
                result[index++] = flatSubArray[j];
            }
        }

        else {
            result[index++] = nestedArray[i];
        }
    }

    return result;
}

function flattenArrayMethod(nestedArray) {
    return nestedArray.flat(Infinity);
}



/**
 * Returns an array containing indices of odd elements in the input array.
 *
 * @param {number[]} numbers - The array of numbers.
 * @return {number[]} - An array containing indices of odd elements.
 *
 * @example
 *    getIndicesOfOddNumbers([1, 2, 3, 4, 5]) => [0, 2, 4]
 *    getIndicesOfOddNumbers([2, 4, 6, 8, 10]) => []
 *    getIndicesOfOddNumbers([11, 22, 33, 44, 55]) => [0, 2, 4]
 */
function getIndicesOfOddNumbers(array) {
    let array_2 = [];
    let index = 0;
    for (let i = 0; i < array.length; ++i) {
        if (array[i] % 2 == 1 || array[i] % 2 == -1) {
            array_2[index++] = i;
        }
    }
    return array_2;
}

function getIndicesOfOddNumbersMethod(numbers) {
    const result = [];
    numbers.forEach(function(num, index) {
        if (num % 2 !== 0) {
            result.push(index);
        }
    });
    return result;
}


/**
 * Returns the array of RGB Hex strings from the specified array of numbers.
 *
 * @param {number[]} arr - The input array.
 * @return {string[]} - The array of RGB Hex strings.
 *
 * @example
 *    getHexRGBValues([ 0, 255, 16777215]) => [ '#000000', '#0000FF', '#FFFFFF' ]
 *    getHexRGBValues([]) => []
 */
function getHexRGBValues(array) {
    const result = [];
    for (let i = 0; i < array.length; ++i) {
        result[i] = `#${array[i].toString(16).padStart(6, '0').toUpperCase()}`;
    }

    return result;
}

function getHexRGBValuesMethod(array) {
    return array.map(function(num) {
        return '#' + num.toString(16).padStart(6, '0').toUpperCase();
    });
}

/**
 * Returns the n largest values from the specified array
 *
 * @param {number[]} arr - The input array
 * @param {number} n - Number of maximum values.
 * @return {number[]} - n largest values.
 *
 * @example
 *   getMaxItems([], 5) => []
 *   getMaxItems([ 1, 2 ], 1) => [ 2]
 *   getMaxItems([ 2, 3, 1 ], 2) => [ 3, 2]
 *   getMaxItems([ 10, 2, 7, 5, 3, -5 ], 3) => [ 10, 7, 5 ]
 *   getMaxItems([ 10, 10, 10, 10 ], 3) => [ 10, 10, 10 ]
 */
function getMaxItems(array, number) {
    if (number <= 0 || array.length === 0) {
        return [];
    }

    const copy = [];
    for (let i = 0; i < array.length; ++i) {
        copy[i] = array[i];
    }

    for (let i = 0; i < copy.length; ++i) {
        for (let j = i + 1; j < copy.length; ++j) {
            if (copy[j] > copy[i]) {
                const temp = copy[i];
                copy[i] = copy[j];
                copy[j] = temp;
            }
        }
    }

    const result = [];
    const limit = Math.min(number, copy.length);
    for (let i = 0; i < limit; ++i) {
        result[i] = copy[i];
    }

    return result;
}

function getMaxItemsMethod(array, number) {
    if (number <= 0 || array.length === 0) {
        return [];
    }
    return array
        .slice()
        .sort(function(a, b) {
            return b - a;
        })
        .slice(0, number);
}

/**
 * Finds and returns an array containing only the common elements found in two arrays.
 *
 * @param {any[]} arr1 - The first array.
 * @param {any[]} arr2 - The second array.
 * @return {any[]} - An array containing common elements.
 *
 * @example
 *    findCommonElements([1, 2, 3], [2, 3, 4]) => [ 2, 3 ]
 *    findCommonElements(['a', 'b', 'c'], ['b', 'c', 'd']) => [ 'b', 'c' ]
 *    findCommonElements([1, 2, 3], ['a', 'b', 'c']) => []
 */
function findCommonElements(array1, array2) {
    const result = [];
    let resultIndex = 0;

    for (let i = 0; i < array1.length; ++i) {
        let isInSecond = false;

        for (let j = 0; j < array2.length; ++j) {
            if (array1[i] === array2[j]) {
                isInSecond = true;
                break;
            }
        }

        if (isInSecond) {
            let isAlreadyAdded = false;

            for (let k = 0; k < resultIndex; ++k) {
                if (array1[i] === result[k]) {
                    isAlreadyAdded = true;
                    break;
                }
            }

            if (!isAlreadyAdded) {
                result[resultIndex++] = array1[i];
            }
        }
    }

    return result;
}

function findCommonElementsMethod(array1, array2) {
    const common = array1.filter(function(item) {
        return array2.includes(item);
    });
    return Array.from(new Set(common));
}

/**
 * Finds the length of the longest increasing and uninterrupted subsequence of a given array of integers.
 *
 * @param {number[]} nums - The array of integers.
 * @return {number} - The length of the longest increasing subsequence.
 *
 * @example
 *    findLongestIncreasingSubsequence([10, 22, 9, 33, 21, 50, 41, 60, 80]) => longest is [41, 60, 80] => 3
 *    findLongestIncreasingSubsequence([3, 10, 2, 1, 20]) => longest is [3, 10] and [1, 20] => 2
 *    findLongestIncreasingSubsequence([50, 3, 10, 7, 40, 80]) => longest is [7, 40, 80] => 3
 */
function findLongestIncreasingSubsequence(nums) {
    if (nums.length === 0) {
        return 0;
    }

    let maxLen = 1;
    let currentLen = 1;

    for (let i = 1; i < nums.length; ++i) {

        if (nums[i] > nums[i - 1]) {
            ++currentLen;
            if (currentLen > maxLen) {
                maxLen = currentLen;
            }
        }

        else {
            currentLen = 1;
        }
    }
    return maxLen;
}

function findLongestIncreasingSubsequenceMethod(nums) {
    if (nums.length === 0) {
        return 0;
    }

    let maxLen = 1;
    let currentLen = 1;

    nums.forEach(function(num, index) {
        if (index === 0) {
            return;
        }
        if (num > nums[index - 1]) {
            currentLen++;
            if (currentLen > maxLen) {
                maxLen = currentLen;
            }
        } else {
            currentLen = 1;
        }
    });

    return maxLen;
}

/**
 * Propagates every item in sequence its position times
 * Returns an array that consists of: one first item, two second items, three third items etc.
 *
 * @param {any[]} arr - The input array
 * @return {any[]}
 *
 * @example :
 *  propagateItemsByPositionIndex([]) => []
 *  propagateItemsByPositionIndex([ 1 ]) => [ 1 ]
 *  propagateItemsByPositionIndex([ 'a', 'b' ]) => [ 'a', 'b','b' ]
 *  propagateItemsByPositionIndex([ 'a', 'b', 'c', null ]) => [ 'a', 'b', 'b', 'c', 'c', 'c',  null, null, null, null ]
 *  propagateItemsByPositionIndex([ 1,2,3,4,5 ]) => [ 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5 ]
 */
function propagateItemsByPositionIndex(array) {
    const result = [];
    let resultIndex = 0;

    for (let i = 0; i < array.length; ++i) {
        for (let j = 0; j <= i; ++j) {
            result[resultIndex++] = array[i];
        }
    }

    return result;
}

function propagateItemsByPositionIndexMethod(array) {
    return array.flatMap(function(item, index) {
        return new Array(index + 1).fill(item);
    });
}
/**
 * Shifts an array by n positions. If n is negative, the array is shifted to the left;
 * if positive, it is shifted to the right.
 *
 * @param {any[]} arr - The array to be shifted.
 * @param {number} n - The number of positions to shift the array elements.
 * @return {any[]} - The shifted array.
 *
 * @example
 *    shiftArray([1, 2, 3, 4, 5], 2) => [4, 5, 1, 2, 3]
 *    shiftArray(['a', 'b', 'c', 'd'], -1) => ['b', 'c', 'd', 'a']
 *    shiftArray([10, 20, 30, 40, 50], -3) => [40, 50, 10, 20, 30]
 */
function shiftArray(array, number) {
    const len = array.length;
    if (len === 0) {
        return [];
    }

    const shift = ((number % len) + len) % len;
    const result = [];

    for (let i = 0; i < len; i += 1) {
        const newIndex = (i + shift) % len;
        result[newIndex] = array[i];
    }

    return result;
}

function shiftArrayMethod(array, number) {
    const len = array.length;
    if (len === 0) {
        return [];
    }
    const shift = ((number % len) + len) % len;
    const tail = array.slice(-shift);
    const head = array.slice(0, len - shift);
    return tail.concat(head);
}

/**
 * Sorts digit names.
 *
 * @param {string[]} arr - The input array.
 * @return {string[]} - Sorted array.
 *
 * @example
 *   sortDigitNamesByNumericOrder([]) => []
 *   sortDigitNamesByNumericOrder([ 'nine','one' ]) => [ 'one', 'nine' ]
 *   sortDigitNamesByNumericOrder([ 'one','two','three' ]) => [ 'one','two', 'three' ]
 *   sortDigitNamesByNumericOrder([ 'nine','eight','nine','eight' ]) => [ 'eight','eight','nine','nine']
 *   sortDigitNamesByNumericOrder([ 'one','one','one','zero' ]) => [ 'zero','one','one','one' ]
 */
function sortDigitNamesByNumericOrder(array) {
    const weights = {
        zero: 0,
        one: 1,
        two: 2,
        three: 3,
        four: 4,
        five: 5,
        six: 6,
        seven: 7,
        eight: 8,
        nine: 9,
    };

    const result = [];
    for (let i = 0; i < array.length; ++i) {
        result[i] = array[i];
    }

    for (let i = 0; i < result.length; ++i) {
        for (let j = i + 1; j < result.length; ++j) {

            if (weights[result[j]] < weights[result[i]]) {
                const temp = result[i];
                result[i] = result[j];
                result[j] = temp;
            }
        }
    }

    return result;
}

function sortDigitNamesByNumericOrderMethod(array) {
    const order = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    return array.slice().sort(function(a, b) {
        return order.indexOf(a) - order.indexOf(b);
    });
}

/**
 * Swaps the head and tail of the specified array:
 * the head (first half) of array move to the end, the tail (last half) move to the start.
 * The middle element (if exists) leave on the same position. *
 *
 * @param {any[]} arr - The input array.
 * @return {any[]} - The swapped array.
 *
 * @example
 *   [ 1, 2, 3, 4, 5 ]   =>  [ 4, 5, 3, 1, 2 ]
 *    \----/   \----/
 *     head     tail
 *
 *   swapHeadAndTail([ 1, 2 ]) => [ 2, 1 ]
 *   swapHeadAndTail([ 1, 2, 3, 4, 5, 6, 7, 8 ]) =>  [ 5, 6, 7, 8, 1, 2, 3, 4 ]
 *   swapHeadAndTail([ 1 ]) => [ 1 ]
 *   swapHeadAndTail([]) => []
 *
 */
function swapHeadAndTail(array) {
    const result = [];
    const half = Math.floor(array.length / 2);
    const tailStart = Math.ceil(array.length / 2);
    let index = 0;

    for (let i = tailStart; i < array.length; ++i) {
        result[index++] = array[i];
    }

    if (array.length % 2 !== 0) {
        result[index++] = array[half];
    }

    for (let i = 0; i < half; ++i) {
        result[index++] = array[i];
    }

    return result;
}

function swapHeadAndTailMethod(array) {
    const half = Math.floor(array.length / 2);
    const tailStart = Math.ceil(array.length / 2);

    const head = array.slice(0, half);
    const middle = array.slice(half, tailStart);
    const tail = array.slice(tailStart);

    return tail.concat(middle, head);
}
