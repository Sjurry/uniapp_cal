// 方式2: ES6 Modules 导出（现代方式）
// 注意：使用ES6模块需要将文件扩展名改为 .mjs 或在 package.json 中设置 "type": "module"

export class UserService {
    constructor() {
        this.users = [];
    }
    
    addUser(name, age) {
        const user = { id: this.users.length + 1, name, age };
        this.users.push(user);
        return user;
    }
    
    getUserById(id) {
        return this.users.find(user => user.id === id);
    }
    
    getAllUsers() {
        return this.users;
    }
}

// 导出单个函数
export function formatUserName(user) {
    return `${user.name} (${user.age}岁)`;
}

// 默认导出
export default UserService;
