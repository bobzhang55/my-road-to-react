import { useWellTrajectory } from "../hook/wellTrajectory";

export function WellTrajectoryComponent() {

    const trajectory = useWellTrajectory();

    return (
        <div>
            <p>
                MD: {trajectory.measuredDepth}
            </p>

            <p>
                Inclination: {trajectory.inclination}
            </p>

            <p>
                TVD: {trajectory.trajectory.calculateWrongTVD().toFixed(2)}
            </p>

            <input
                type="number"
                value={trajectory.measuredDepth}
                onChange={e =>
                    trajectory.setMeasuredDepth(
                        Number(e.target.value)
                    )
                }
            />
        </div>
    );
}