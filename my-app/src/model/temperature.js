export class Temperature {
    constructor(celsius = 0, unit = 'C') {
        this.celsius = celsius;
        this.unit = unit;
    }

    get value() {
        if (this.unit === 'C') {
            return Math.round(this.celsius);
        }
        return Math.round((this.celsius * 9) / 5 + 32);
    }

    // Step by 1°C when in Celsius, or 5/9°C (which equals 1°F) when in Fahrenheit ==>not make sensee to me!
    get #stepInCelsius() {
        return this.unit === 'C' ? 1 : 5/9;
    }

    increase() {
        return new Temperature(this.celsius + this.#stepInCelsius, this.unit);
    }

    decrease() {
        return new Temperature(this.celsius - this.#stepInCelsius, this.unit);
    }

    reset() {
        return new Temperature(0, this.unit);
    }

    toggleUnit() {
        const nextUnit = this.unit === 'C' ? 'F' : 'C';
        return new Temperature(this.celsius, nextUnit);
    }
}