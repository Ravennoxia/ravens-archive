import assert from "node:assert/strict"
import {test} from "node:test"
import {clampColumnWidth, getSpriteScale} from "../../src/features/tamagotchi/tamaTable/functions/tamaTableLayout.ts"

test("device sprites use the largest whole-number scale that fits the slot", () => {
    assert.equal(getSpriteScale(10, 10), 7)
    assert.equal(getSpriteScale(16, 16), 4)
    assert.equal(getSpriteScale(36, 24), 2)
    assert.equal(getSpriteScale(28, 36), 2)
    assert.equal(getSpriteScale(36, 45), 1)
    assert.equal(getSpriteScale(64, 64), 1)
})

test("fast resize drags land on the column's width limits", () => {
    assert.equal(clampColumnWidth(69, 74, 175), 74)
    assert.equal(clampColumnWidth(182, 74, 175), 175)
    assert.equal(clampColumnWidth(138, 74, 175), 138)
})
