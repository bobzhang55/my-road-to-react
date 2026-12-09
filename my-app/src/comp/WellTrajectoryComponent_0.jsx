import { useWellTrajectory_0 } from "../hook/wellTrajectory_0";

export function WellTrajectoryComponent_0() {

    const trajectory = useWellTrajectory_0();

    return (
        <div>
            <p>
                MD: {trajectory.measuredDepth}
            </p>

            <p>
                Inclination: {trajectory.inclination}
            </p>

            <p>
                TVD: {trajectory.tvd.toFixed(2)}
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