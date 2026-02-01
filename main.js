// 方式1: CommonJS 调用（Node.js默认，类似Java）

// 调用导出的函数对象
const calc = require('./utils/Calculator');
console.log('=== CommonJS 方式调用 ===');
console.log('5 + 3 =', calc.add(5, 3));
console.log('10 - 4 =', calc.subtract(10, 4));
console.log('6 * 7 =', calc.multiply(6, 7));
console.log('20 / 4 =', calc.divide(20, 4));

// 调用导出的类（类似Java的类实例化）
const { Calculator } = require('./utils/Calculator');
const myCalc = new Calculator();
console.log('\n=== 使用类实例 ===');
console.log('8 + 2 =', myCalc.add(8, 2));
console.log('15 - 5 =', myCalc.subtract(15, 5));

// 调用导出的实例（单例模式）
const { calculator } = require('./utils/Calculator');
console.log('\n=== 使用单例实例 ===');
console.log('9 * 3 =', calculator.multiply(9, 3));

// 方式2: ES6 Modules 调用（需要package.json中设置"type": "module"）
// import { UserService, formatUserName } from './utils/UserService.js';
// import UserService from './utils/UserService.js';
// 
// const userService = new UserService();
// const user = userService.addUser('张三', 25);
// console.log('\n=== ES6 Modules 方式 ===');
// console.log('添加用户:', user);
// console.log('格式化用户名:', formatUserName(user));

// 方式3: 动态导入（可以在CommonJS中使用ES6模块）
async function useES6Module() {
    try {
        const { UserService, formatUserName } = await import('./utils/UserService.mjs');
        const userService = new UserService();
        const user = userService.addUser('李四', 30);
        console.log('\n=== 动态导入 ES6 模块 ===');
        console.log('添加用户:', user);
        console.log('格式化用户名:', formatUserName(user));
        console.log('所有用户:', userService.getAllUsers());
    } catch (error) {
        console.log('\n=== ES6 模块导入失败 ===');
        console.log('错误:', error.message);
    }
}

useES6Module();
