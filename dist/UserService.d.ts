export interface User {
    id: number;
    name: string;
    age: number;
}
export declare class UserService {
    private users;
    addUser(name: string, age: number): User;
    getUserById(id: number): User | undefined;
    getAllUsers(): User[];
    formatUser(user: User): string;
}
//# sourceMappingURL=UserService.d.ts.map