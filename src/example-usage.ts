// 演示如何使用路径别名 @ 导入文件

// 方式1: 使用 @/ 导入（推荐）
import { Calculator, formatResult } from '@/Calculator';
import { UserService } from '@/UserService';

// 方式2: 使用 @src/ 导入（也可以）
// import { Calculator } from '@src/Calculator';

// 方式3: 导入主文件（如果需要）
// import * as mainModule from '@/main';

function example() {
    console.log('=== 使用路径别名导入示例 ===\n');
    
    const calc = new Calculator('示例计算器');
    console.log('计算器名称:', calc.getName());
    
    const result = calc.add(100, 200);
    console.log(formatResult('100 + 200', result));
    
    const userService = new UserService();
    const user = userService.addUser('测试用户', 20);
    console.log('添加用户:', userService.formatUser(user));
}

// 执行示例
if (require.main === module) {
    example();
}
