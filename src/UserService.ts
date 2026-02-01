// TypeScript 接口定义（类似 Java 的接口）
export interface User {
    id: number;
    name: string;
    age: number;
}

// TypeScript 类（类似 Java 的 Service 类）
export class UserService {
    private users: User[] = [];

    // 添加用户方法
    public addUser(name: string, age: number): User {
        const user: User = {
            id: this.users.length + 1,
            name,
            age
        };
        this.users.push(user);
        return user;
    }

    // 根据ID获取用户
    public getUserById(id: number): User | undefined {
        return this.users.find(user => user.id === id);
    }

    // 获取所有用户
    public getAllUsers(): User[] {
        return this.users;
    }

    // 格式化用户信息
    public formatUser(user: User): string {
        return `${user.name} (${user.age}岁, ID: ${user.id})`;
    }
}
