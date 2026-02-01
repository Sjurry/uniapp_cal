// 方式1: CommonJS 导出（Node.js默认方式，类似Java的类）

// 导出单个函数
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

// 导出多个函数（类似Java的静态方法）
module.exports = {
    add,
    subtract,
    multiply: function(a, b) {
        return a * b;
    },
    divide: function(a, b) {
        if (b === 0) {
            throw new Error('除数不能为0');
        }
        return a / b;
    }
};

// 或者导出为类（更类似Java）
class Calculator {
    constructor() {
        this.name = 'Calculator';
    }
    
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
}

// 导出类
module.exports.Calculator = Calculator;

// 也可以直接导出实例
module.exports.calculator = new Calculator();
