import { twMerge } from 'tailwind-merge';
import { mergeProps } from 'vue';

export const ptViewMerge = (
    globalPTProps: Record<string, unknown> = {},
    selfPTProps: Record<string, unknown> = {},
    datasets?: Record<string, unknown>,
) => {
    const { class: globalClass, ...globalRest } = globalPTProps;
    const { class: selfClass, ...selfRest } = selfPTProps;

    return mergeProps(
        { class: twMerge(globalClass as string | undefined, selfClass as string | undefined) },
        globalRest,
        selfRest,
        datasets ?? {},
    );
};
