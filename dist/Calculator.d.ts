export declare class Calculator {
    private name;
    constructor(name?: string);
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
    multiply(a: number, b: number): number;
    divide(a: number, b: number): number;
    static addStatic(a: number, b: number): number;
    getName(): string;
}
export declare function formatResult(operation: string, result: number): string;
//# sourceMappingURL=Calculator.d.ts.map