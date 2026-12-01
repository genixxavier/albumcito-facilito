/** Fuente de azar: devuelve un número en [0, 1), como `Math.random`. */
export type RandomSource = () => number;

export const RANDOM_SOURCE = Symbol('RANDOM_SOURCE');
