import { Button } from "./Button";
import { Display } from "./Display";
import { btnNames, constans } from "../assets/constants";
import type { CountProps } from "../assets/types";



export const Counter = ({
    count,
    increamentBtn,
    resetBtn,
}: CountProps) => {
    return (
        <div className="counter">
            <Display count={count} />
            <div className="buttons">
                <Button
                    title={btnNames.INCREMENT_BTN}
                    disabled={count === constans.MAX_VALUE}
                    onClick={increamentBtn}
                />
                <Button
                    title={btnNames.RESET_BTN}
                    disabled={count === constans.MIN_VALUE}
                    onClick={resetBtn}
                />
            </div>
        </div>
    );
};
