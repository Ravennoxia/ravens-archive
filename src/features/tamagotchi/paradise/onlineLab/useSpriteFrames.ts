import {useStoredSetting} from "../../../../global/useStoredSetting.ts"
import {type FaceFrames, fieldPoseCount, poseCount, restoreFaceFrames, restorePose} from "./onlineLabModel.ts"

export function useSpriteFrames(kind: "tama" | "field") {
    const field = kind === "field"
    const [pose, onPoseChange] = useStoredSetting(field ? "paradise.fieldPose" : "paradise.pose", 1,
        value => restorePose(value, field ? fieldPoseCount : poseCount))
    // Preserve the saved Tama expressions from before Settings and Download shared controls.
    const [faceFrames, setFaceFrames] = useStoredSetting<FaceFrames>(
        field ? "paradise.fieldFace" : "paradise.downloadFace", {}, restoreFaceFrames)
    return {kind, pose, onPoseChange, faceFrames, setFaceFrames}
}

export type SpriteFrameProps = ReturnType<typeof useSpriteFrames>
