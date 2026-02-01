# TypeScript 调用方法示例（类似 Java）

演示如何在 TypeScript 中调用方法，类似 Java 的 main 函数和类方法调用。

## 安装依赖

```bash
npm install
```

## 运行方式

### 方式1: 编译后运行（推荐，类似 Java 编译运行）

```bash
# 编译 TypeScript
npm run ts:build

# 运行编译后的 JavaScript
node dist/main.js
```

或者一步完成：
```bash
npm run ts:start
```

### 方式2: 直接运行 TypeScript（需要 ts-node）

```bash
npm run ts:dev
```

### 方式3: 监听模式（自动编译）

```bash
npm run ts:watch
```

## TypeScript vs Java 对比

| Java | TypeScript |
|------|------------|
| `public class Calculator` | `export class Calculator` |
| `public static void main(String[] args)` | `function main(): void` |
| `Calculator calc = new Calculator()` | `const calc = new Calculator()` |
| `calc.add(5, 3)` | `calc.add(5, 3)` |
| `Calculator.addStatic(5, 3)` | `Calculator.addStatic(5, 3)` |
| `private int value` | `private value: number` |
| `public int add(int a, int b)` | `public add(a: number, b: number): number` |
| `interface User` | `export interface User` |

## 主要特性

### 1. 类定义（类似 Java 类）

```typescript
export class Calculator {
    private name: string;
    
    constructor(name: string = 'Calculator') {
        this.name = name;
    }
    
    public add(a: number, b: number): number {
        return a + b;
    }
    
    public static addStatic(a: number, b: number): number {
        return a + b;
    }
}
```

### 2. Main 函数（类似 Java 的 main 方法）

```typescript
function main(): void {
    const calculator = new Calculator();
    const result = calculator.add(10, 5);
    console.log(result);
}

// 执行主函数
if (require.main === module) {
    main();
}
```

### 3. 接口定义（类似 Java 接口）

```typescript
export interface User {
    id: number;
    name: string;
    age: number;
}
```

### 4. 方法调用

```typescript
// 实例方法调用
const calc = new Calculator();
calc.add(5, 3);

// 静态方法调用
Calculator.addStatic(5, 3);

// 导入其他类
import { UserService } from './UserService';
const service = new UserService();
service.addUser('张三', 25);
```

## 项目结构

```
src/
├── main.ts          # 主入口文件（类似 Java 的 Main.java）
├── Calculator.ts    # 计算器类（类似 Java 的 Calculator.java）
└── UserService.ts   # 用户服务类（类似 Java 的 UserService.java）

dist/                # 编译后的 JavaScript 文件（类似 Java 的 .class 文件）
tsconfig.json        # TypeScript 配置文件（类似 Java 的 pom.xml 或 build.gradle）
```

## 类型安全

TypeScript 提供类型检查，类似 Java 的强类型：

```typescript
// ✅ 正确
const result: number = calculator.add(5, 3);

// ❌ 错误：类型不匹配
const result: string = calculator.add(5, 3);  // 编译错误
```

## 注意事项

1. TypeScript 需要编译成 JavaScript 才能运行（类似 Java 编译成字节码）
2. 使用 `ts-node` 可以直接运行 TypeScript 文件（类似 Java 的 `java` 命令）
3. TypeScript 支持类型推断，但建议显式声明类型（类似 Java）
4. 使用 `export` 导出类和方法（类似 Java 的 `public`）
5. 使用 `private`、`protected`、`public` 控制访问权限（类似 Java）
