import { sum } from "../src/sum";

test("Deve somar dois numeros", () => {
    expect(sum(1, 2)).toBe(3);
})
