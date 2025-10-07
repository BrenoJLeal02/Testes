const { calcularIMC, classificarIMC } = require('../src/imcCalculator');

describe('Testes de Funcionalidade IMC', () => {

    test('deve calcular o IMC corretamente (80kg, 1.75m -> 26.1)', () => {
        expect(calcularIMC(80, 1.75)).toBe(26.1);
    });

    test('deve lançar erro se peso ou altura for zero ou negativo', () => {
        expect(() => calcularIMC(0, 1.75)).toThrow("Peso e altura devem ser valores positivos.");
        expect(() => calcularIMC(80, -1.75)).toThrow("Peso e altura devem ser valores positivos.");
    });

    test('deve classificar IMC < 18.5 como Baixo Peso', () => {
        expect(classificarIMC(18.4)).toBe('Baixo Peso');
    });

    test('deve classificar IMC entre 18.5 e 24.9 como Peso Normal', () => {
        expect(classificarIMC(18.5)).toBe('Peso Normal');
        expect(classificarIMC(24.9)).toBe('Peso Normal');
    });

    test('deve classificar IMC entre 25.0 e 29.9 como Sobrepeso', () => {
        expect(classificarIMC(25.0)).toBe('Sobrepeso');
        expect(classificarIMC(29.9)).toBe('Sobrepeso');
    });
    
    test('deve classificar IMC entre 30.0 e 34.9 como Obesidade Grau I', () => {
        expect(classificarIMC(30.0)).toBe('Obesidade Grau I');
        expect(classificarIMC(34.9)).toBe('Obesidade Grau I');
    });

    test('deve classificar IMC entre 35.0 e 39.9 como Obesidade Grau II (Severa)', () => {
        expect(classificarIMC(35.0)).toBe('Obesidade Grau II (Severa)');
        expect(classificarIMC(39.9)).toBe('Obesidade Grau II (Severa)');
    });

    test('deve classificar IMC >= 40.0 como Obesidade Grau III (Mórbida)', () => {
        expect(classificarIMC(40.0)).toBe('Obesidade Grau III (Mórbida)');
        expect(classificarIMC(45.0)).toBe('Obesidade Grau III (Mórbida)');
    });
});