import { constans } from "../assets/constants";
import type { DisplayProps } from "../assets/types";


export const Display = ({ count }: DisplayProps) => {
    const displayClass =
        count === constans.MAX_VALUE ? "display red" : "display";
    return <div className={displayClass}>{count}</div>;
};
