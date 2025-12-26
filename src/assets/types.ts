export type CountProps = {
    count: number;
    increamentBtn: () => void;
    resetBtn: () => void;
};

export type DisplayProps = {
    count: number;
};

export type ButtonProps = {
    title: string;
    onClick: () => void;
    disabled?: boolean;
};
