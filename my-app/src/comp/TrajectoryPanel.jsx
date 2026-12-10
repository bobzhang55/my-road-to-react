import { useWellTrajectory } from "../hook/wellTrajectory";

export function TrajectoryPanel() {
    const {
        measuredDepth,
        setMeasuredDepth,
        trajectory
    } = useWellTrajectory();

    return (
        <div>    
            <p>TVD: {trajectory.calculateTVD().toFixed(2)}</p>
             <input
                type="number"
                value={measuredDepth}
                onChange={(e) => setMeasuredDepth(Number(e.target.value))}
            />
        </div>
    );
}
