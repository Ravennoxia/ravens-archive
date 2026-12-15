export type PoseLayer = { frame: number, position: [number, number] }
export type TamaPose = { bodyFrame: number, eyes: PoseLayer | null, mouth: PoseLayer | null }
