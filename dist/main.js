"use strict";
// TypeScript 主入口文件（类似 Java 的 main 函数）
Object.defineProperty(exports, "__esModule", { value: true });
const Calculator_1 = require("./Calculator");
const UserService_1 = require("./UserService");
// 方式1: 类似 Java 的 main 函数
function main() {
    console.log('=== TypeScript 主函数调用 ===\n');
    // 调用类方法（类似 Java 的实例方法）
    const calculator = new Calculator_1.Calculator('我的计算器');
    console.log('计算器名称:', calculator.getName());
    const result1 = calculator.add(10, 5);
    console.log((0, Calculator_1.formatResult)('10 + 5', result1));
    const result2 = calculator.multiply(6, 7);
    console.log((0, Calculator_1.formatResult)('6 × 7', result2));
    // 调用静态方法（类似 Java 的静态方法）
    const result3 = Calculator_1.Calculator.addStatic(20, 30);
    console.log((0, Calculator_1.formatResult)('20 + 30 (静态方法)', result3));
    // 调用其他类的方法
    console.log('\n=== 用户服务调用 ===');
    const userService = new UserService_1.UserService();
    const user1 = userService.addUser('张三', 25);
    const user2 = userService.addUser('李四', 30);
    console.log('添加用户1:', userService.formatUser(user1));
    console.log('添加用户2:', userService.formatUser(user2));
    console.log('所有用户数量:', userService.getAllUsers().length);
    // 调用其他函数
    console.log('\n=== 调用其他函数 ===');
    callOtherFunctions();
}
// 方式2: 定义其他函数（类似 Java 的私有方法）
function callOtherFunctions() {
    const calc = new Calculator_1.Calculator();
    const result = calc.divide(100, 4);
    console.log((0, Calculator_1.formatResult)('100 ÷ 4', result));
}
// 方式3: 异步函数调用
async function asyncMain() {
    console.log('\n=== 异步函数调用 ===');
    const userService = new UserService_1.UserService();
    // 模拟异步操作
    await new Promise(resolve => setTimeout(resolve, 100));
    const user = userService.addUser('王五', 28);
    console.log('异步添加用户:', userService.formatUser(user));
}
// 执行主函数（类似 Java 的 public static void main）
if (require.main === module) {
    // 同步执行
    main();
    // 异步执行
    asyncMain().then(() => {
        console.log('\n=== 程序执行完成 ===');
    }).catch(error => {
        console.error('执行错误:', error);
    });
}
// 也可以直接调用（Node.js 环境）
// main();
// asyncMain();
//# sourceMappingURL=main.js.map