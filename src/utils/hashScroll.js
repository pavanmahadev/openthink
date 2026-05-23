import { useEffect } from 'react';

const getHashParams = () => {
    const hash = window.location.hash || '';
    const queryIndex = hash.indexOf('?');

    if (queryIndex === -1) {
        return new URLSearchParams();
    }

    return new URLSearchParams(hash.slice(queryIndex + 1));
};

export const useHashScroll = (targetMap, delay = 80) => {
    useEffect(() => {
        const params = getHashParams();

        const match = Object.entries(targetMap).find(([paramName, valueMap]) => {
            const paramValue = params.get(paramName);
            return paramValue && valueMap[paramValue];
        });

        if (!match) {
            return;
        }

        const [paramName, valueMap] = match;
        const target = document.getElementById(valueMap[params.get(paramName)]);

        if (!target) {
            return;
        }

        window.setTimeout(() => {
            const headerOffset = 88;
            const targetTop = target.getBoundingClientRect().top + window.scrollY;

            window.scrollTo({
                top: Math.max(0, targetTop - headerOffset),
                behavior: 'smooth'
            });
        }, delay);
    }, []);
};
