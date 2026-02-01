"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
// TypeScript 类（类似 Java 的 Service 类）
class UserService {
    constructor() {
        this.users = [];
    }
    // 添加用户方法
    addUser(name, age) {
        const user = {
            id: this.users.length + 1,
            name,
            age
        };
        this.users.push(user);
        return user;
    }
    // 根据ID获取用户
    getUserById(id) {
        return this.users.find(user => user.id === id);
    }
    // 获取所有用户
    getAllUsers() {
        return this.users;
    }
    // 格式化用户信息
    formatUser(user) {
        return `${user.name} (${user.age}岁, ID: ${user.id})`;
    }
}
exports.UserService = UserService;
//# sourceMappingURL=UserService.js.map