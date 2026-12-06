export class Temperature {
    constructor(celsius = 0, unit = 'C') {
        this.celsius = celsius;
        this.unit = unit;
    }

    get value() {
        if (this.unit === 'C') {
            return this.celsius;
        }
        return Math.round((this.celsius * 9) / 5 + 32);
    }

    // Return a NEW instance for every state change so React re-renders
    increase() {
        return new Temperature(this.celsius + 1, this.unit);
    }

    decrease() {
        return new Temperature(this.celsius - 1, this.unit);
    }

    reset() {
        return new Temperature(0, this.unit);
    }

    toggleUnit() {
        const nextUnit = this.unit === 'C' ? 'F' : 'C';
        return new Temperature(this.celsius, nextUnit);
    }
}