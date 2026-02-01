# Node.js 调用 JS 方法示例

演示在 Node.js 中如何调用其他 JS 文件的方法，类似 Java 的类调用方式。

## 运行方式

```bash
node main.js
```

或

```bash
npm start
```

## 主要方式

### 1. CommonJS 方式（Node.js 默认）

**导出（类似 Java 的类）：**
```javascript
// utils/Calculator.js
module.exports = {
    add: function(a, b) { return a + b; }
};

// 或导出类
class Calculator {
    add(a, b) { return a + b; }
}
module.exports.Calculator = Calculator;
```

**调用：**
```javascript
const calc = require('./utils/Calculator');
calc.add(5, 3);

// 或使用类
const { Calculator } = require('./utils/Calculator');
const calc = new Calculator();
calc.add(5, 3);
```

### 2. ES6 Modules 方式

**导出：**
```javascript
// utils/UserService.js
export class UserService {
    addUser(name, age) { ... }
}
```

**调用：**
```javascript
// 方式A: 如果 package.json 中设置了 "type": "module"
import { UserService } from './utils/UserService.js';

// 方式B: 使用 .mjs 扩展名（推荐，无需修改package.json）
import { UserService } from './utils/UserService.mjs';

const service = new UserService();
service.addUser('张三', 25);
```

### 3. 动态导入（在 CommonJS 中使用 ES6 模块）

```javascript
const { UserService } = await import('./utils/UserService.js');
```

## 与 Java 的对比

| Java | Node.js (CommonJS) | Node.js (ES6) |
|------|-------------------|---------------|
| `public class Calculator` | `module.exports = { ... }` | `export class Calculator` |
| `Calculator calc = new Calculator()` | `const calc = require('./Calculator')` | `import Calculator from './Calculator.js'` |
| `calc.add(5, 3)` | `calc.add(5, 3)` | `calc.add(5, 3)` |
| `static method` | `module.exports.method = ...` | `export function method() {}` |

## 注意事项

1. **CommonJS** 是 Node.js 的默认方式，使用 `require()` 和 `module.exports`
2. **ES6 Modules** 有两种方式：
   - 在 `package.json` 中设置 `"type": "module"`，然后使用 `.js` 扩展名
   - 使用 `.mjs` 扩展名（推荐，无需修改package.json配置）
3. 可以在 CommonJS 中使用 `await import()` 动态导入 ES6 模块
4. ES6 模块的文件路径需要使用相对路径或绝对路径，必须包含扩展名（`.js` 或 `.mjs`）
5. CommonJS 和 ES6 模块可以混用，但需要注意导入方式
