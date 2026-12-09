// domain/WellTrajectory.ts

export class WellTrajectory {

    constructor(measuredDepth, inclination, azimuth) {
        this.measuredDepth = measuredDepth;
        this.inclination = inclination;
        this.azimuth = azimuth;
    }

    calculateTVD() {
        const radians = this.inclination * Math.PI / 180;
        return this.measuredDepth * Math.cos(radians);
    }

    calculateWrongTVD() {
        const radians = this.inclination * Math.PI / 180;
        return this.measuredDepth * Math.sin(radians);
    }
}