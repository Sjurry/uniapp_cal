# 为什么执行 dist 里的 main 而不是 src 下的 main？

## 原因说明

### 1. TypeScript 是编译型语言

TypeScript 不能直接运行，需要先编译成 JavaScript：

```
TypeScript (.ts)  →  编译 (tsc)  →  JavaScript (.js)  →  运行 (node)
```

### 2. Node.js 只能运行 JavaScript

Node.js 运行时只能执行 JavaScript 文件，不能直接执行 TypeScript 文件。

### 3. 编译配置

在 `tsconfig.json` 中配置了：

```json
{
  "compilerOptions": {
    "outDir": "./dist",    // 编译输出目录
    "rootDir": "./src"     // 源代码目录
  }
}
```

所以：
- **源代码**：`src/main.ts` (TypeScript)
- **编译后**：`dist/main.js` (JavaScript) ← Node.js 运行这个

## 两种运行方式对比

### 方式1：编译后运行（传统方式，类似 Java）

```bash
# 步骤1: 编译 TypeScript → JavaScript
tsc
# 或
npm run ts:build

# 步骤2: 运行编译后的 JavaScript
node dist/main.js
# 或
npm run ts:start  # 自动编译+运行
```

**流程：**
```
src/main.ts  →  [编译]  →  dist/main.js  →  [运行]  →  输出结果
```

**优点：**
- 生产环境标准流程
- 可以检查编译错误
- 生成类型声明文件

**缺点：**
- 需要两步操作
- 修改代码后需要重新编译

### 方式2：直接运行 TypeScript（开发时推荐）

使用 `ts-node` 可以直接运行 TypeScript 文件，无需编译：

```bash
# 直接运行 src/main.ts
ts-node src/main.ts
# 或
npm run ts:dev
```

**流程：**
```
src/main.ts  →  [ts-node 内部编译+运行]  →  输出结果
```

**优点：**
- 一步到位，开发方便
- 修改代码后直接运行
- 类似 Java 的 `java Main.java`（虽然 Java 也需要编译）

**缺点：**
- 运行速度稍慢（每次都要编译）
- 不适合生产环境

## 实际演示

### 查看文件结构

```
项目/
├── src/
│   ├── main.ts          ← TypeScript 源代码（不能直接运行）
│   ├── Calculator.ts
│   └── UserService.ts
├── dist/                ← 编译后的目录
│   ├── main.js          ← JavaScript 文件（可以运行）
│   ├── Calculator.js
│   └── UserService.js
└── tsconfig.json
```

### 尝试直接运行 src/main.ts（会失败）

```bash
node src/main.ts
# ❌ 错误：无法识别 TypeScript 语法
```

### 正确方式

```bash
# ✅ 方式1：编译后运行
npm run ts:build
node dist/main.js

# ✅ 方式2：使用 ts-node 直接运行
npm run ts:dev
# 或
npx ts-node src/main.ts
```

## 与 Java 的对比

| Java | TypeScript |
|------|------------|
| `Main.java` (源代码) | `src/main.ts` (源代码) |
| `javac Main.java` (编译) | `tsc` (编译) |
| `Main.class` (字节码) | `dist/main.js` (JavaScript) |
| `java Main` (运行) | `node dist/main.js` (运行) |
| 或 `java Main.java` (Java 11+) | `ts-node src/main.ts` (直接运行) |

## 推荐工作流程

### 开发时
```bash
npm run ts:dev        # 直接运行，快速开发
```

### 生产环境
```bash
npm run ts:build      # 编译
node dist/main.js     # 运行编译后的文件
```

### 监听模式（自动编译）
```bash
npm run ts:watch      # 修改代码后自动重新编译
# 然后在另一个终端运行
node dist/main.js
```
