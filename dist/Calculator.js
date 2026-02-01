"use strict";
// TypeScript 类定义（类似 Java 类）
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculator = void 0;
exports.formatResult = formatResult;
class Calculator {
    constructor(name = 'Calculator') {
        this.name = name;
    }
    // 公共方法（类似 Java 的 public 方法）
    add(a, b) {
        return a + b;
    }
    subtract(a, b) {
        return a - b;
    }
    multiply(a, b) {
        return a * b;
    }
    divide(a, b) {
        if (b === 0) {
            throw new Error('除数不能为0');
        }
        return a / b;
    }
    // 静态方法（类似 Java 的 static 方法）
    static addStatic(a, b) {
        return a + b;
    }
    getName() {
        return this.name;
    }
}
exports.Calculator = Calculator;
// 导出单个函数（类似 Java 的工具类方法）
function formatResult(operation, result) {
    return `${operation} = ${result}`;
}
//# sourceMappingURL=Calculator.js.map