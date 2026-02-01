// TypeScript 类定义（类似 Java 类）

export class Calculator {
    private name: string;

    constructor(name: string = 'Calculator') {
        this.name = name;
    }

    // 公共方法（类似 Java 的 public 方法）
    public add(a: number, b: number): number {
        return a + b;
    }

    public subtract(a: number, b: number): number {
        return a - b;
    }

    public multiply(a: number, b: number): number {
        return a * b;
    }

    public divide(a: number, b: number): number {
        if (b === 0) {
            throw new Error('除数不能为0');
        }
        return a / b;
    }

    // 静态方法（类似 Java 的 static 方法）
    public static addStatic(a: number, b: number): number {
        return a + b;
    }

    public getName(): string {
        return this.name;
    }
}

// 导出单个函数（类似 Java 的工具类方法）
export function formatResult(operation: string, result: number): string {
    return `${operation} = ${result}`;
}
