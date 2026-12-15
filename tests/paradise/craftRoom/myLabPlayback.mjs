// Reference inputs for the independent playback interpreter and sprite-sheet checks.
export const sheetInfo = {
    "fountain": [
        {
            "entry": 0,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 2,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 3,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "pole": [
        {
            "entry": 0,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "hot-air-balloon": [
        {
            "entry": 0,
            "frameCount": 1,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 1,
            "paletteMode": "fixed"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "fixed"
        },
        {
            "entry": 3,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "obstacle-course": [
        {
            "entry": 0,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 1,
            "paletteMode": "fixed"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "coffee-cup-ride": [
        {
            "entry": 0,
            "frameCount": 12,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 1,
            "paletteMode": "fixed"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "ferris-wheel": [
        {
            "entry": 0,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "effect"
        },
        {
            "entry": 3,
            "frameCount": 1,
            "paletteMode": "fixed"
        },
        {
            "entry": 4,
            "frameCount": 2,
            "paletteMode": "effect"
        },
        {
            "entry": 5,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "doll": [
        {
            "entry": 0,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 2,
            "paletteMode": "fixed"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "panda-car": [
        {
            "entry": 0,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 1,
            "paletteMode": "craft-color"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "waterfall": [
        {
            "entry": 0,
            "frameCount": 1,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 2,
            "paletteMode": "craft-color"
        },
        {
            "entry": 2,
            "frameCount": 1,
            "paletteMode": "fixed"
        },
        {
            "entry": 3,
            "frameCount": 2,
            "paletteMode": "fixed"
        },
        {
            "entry": 4,
            "frameCount": 2,
            "paletteMode": "fixed"
        },
        {
            "entry": 5,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ],
    "swing": [
        {
            "entry": 0,
            "frameCount": 1,
            "paletteMode": "craft-color"
        },
        {
            "entry": 1,
            "frameCount": 1,
            "paletteMode": "craft-color"
        },
        {
            "entry": 2,
            "frameCount": 5,
            "paletteMode": "craft-color"
        },
        {
            "entry": 3,
            "frameCount": 5,
            "paletteMode": "fixed"
        },
        {
            "entry": 4,
            "frameCount": 1,
            "paletteMode": "craft-color"
        },
        {
            "entry": 5,
            "frameCount": 1,
            "paletteMode": "craft-color"
        }
    ]
}

export const scriptsByToy = {
    "fountain": [
        {
            "variantIndex": 0,
            "baseId": 60928,
            "scripts": [{
                "index": 0,
                "id": 60928,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 60929,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60932, 2, 65496, 2]
                }, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60933, 5, 65520, 65531, 5]
                }, {"wordOffset": 22, "opcode": 16, "mask": 236, "args": [60934, 5, 16, 65531, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60935, 50, 34, 20, 50]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 60930,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [60928, 32767]}]
            }, {
                "index": 3,
                "id": 60931,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [60928, 1, 32767]}]
            }, {
                "index": 4,
                "id": 60932,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60929]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [4096, 3686, 5]
                }, {"wordOffset": 7, "opcode": 7, "mask": 42, "args": [281, 256, 5]}, {
                    "wordOffset": 11,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3686, 4096, 5]
                }, {"wordOffset": 15, "opcode": 7, "mask": 42, "args": [256, 281, 5]}]
            }, {
                "index": 5,
                "id": 60933,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 6,
                "id": 60934,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 5, "opcode": 2, "mask": 2, "args": [10]}, {
                    "wordOffset": 7,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }]
            }, {
                "index": 7,
                "id": 60935,
                "headerWord": 23,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 8]
                }, {"wordOffset": 24, "opcode": 36, "mask": 32, "args": [13]}, {
                    "wordOffset": 26,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 30, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 38, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 60928,
            "scripts": [{
                "index": 0,
                "id": 60928,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 60929,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60932, 2, 65496, 2]
                }, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60933, 5, 65520, 65531, 5]
                }, {"wordOffset": 22, "opcode": 16, "mask": 236, "args": [60934, 5, 16, 65531, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60935, 50, 10, 5, 50]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 60930,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [60928, 32767]}]
            }, {
                "index": 3,
                "id": 60931,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [60928, 1, 32767]}]
            }, {
                "index": 4,
                "id": 60932,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60929]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [4096, 3686, 5]
                }, {"wordOffset": 7, "opcode": 7, "mask": 42, "args": [281, 256, 5]}, {
                    "wordOffset": 11,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3686, 4096, 5]
                }, {"wordOffset": 15, "opcode": 7, "mask": 42, "args": [256, 281, 5]}]
            }, {
                "index": 5,
                "id": 60933,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 6,
                "id": 60934,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 5, "opcode": 2, "mask": 2, "args": [10]}, {
                    "wordOffset": 7,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }]
            }, {
                "index": 7,
                "id": 60935,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 60928,
            "scripts": [{
                "index": 0,
                "id": 60928,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 60929,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60932, 2, 65496, 2]
                }, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60933, 5, 65520, 65531, 5]
                }, {"wordOffset": 22, "opcode": 16, "mask": 236, "args": [60934, 5, 16, 65531, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 196,
                    "args": [60935, 50, 50]
                }, {"wordOffset": 32, "opcode": 0, "mask": 2, "args": [90]}, {
                    "wordOffset": 34,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 35, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 60930,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [60928, 32767]}]
            }, {
                "index": 3,
                "id": 60931,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [60928, 1, 32767]}]
            }, {
                "index": 4,
                "id": 60932,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60929]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [4096, 3686, 5]
                }, {"wordOffset": 7, "opcode": 7, "mask": 42, "args": [281, 256, 5]}, {
                    "wordOffset": 11,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3686, 4096, 5]
                }, {"wordOffset": 15, "opcode": 7, "mask": 42, "args": [256, 281, 5]}]
            }, {
                "index": 5,
                "id": 60933,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 6,
                "id": 60934,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 5, "opcode": 2, "mask": 2, "args": [10]}, {
                    "wordOffset": 7,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }]
            }, {
                "index": 7,
                "id": 60935,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 24, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 6, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65512, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 35,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 39, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 43,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 45, "opcode": 4, "mask": 100, "args": [1, 65512, 20]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 6, 20]
                }, {"wordOffset": 53, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 57,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 24, 20]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 70, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 74,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 78, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 60928,
            "scripts": [{
                "index": 0,
                "id": 60928,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 60929,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60932, 2, 65496, 2]
                }, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60933, 5, 65520, 65531, 5]
                }, {"wordOffset": 22, "opcode": 16, "mask": 236, "args": [60934, 5, 16, 65531, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60935, 50, 32, 21, 50]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 60930,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [60928, 32767]}]
            }, {
                "index": 3,
                "id": 60931,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [60928, 1, 32767]}]
            }, {
                "index": 4,
                "id": 60932,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60929]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [4096, 3686, 5]
                }, {"wordOffset": 7, "opcode": 7, "mask": 42, "args": [281, 256, 5]}, {
                    "wordOffset": 11,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3686, 4096, 5]
                }, {"wordOffset": 15, "opcode": 7, "mask": 42, "args": [256, 281, 5]}]
            }, {
                "index": 5,
                "id": 60933,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 6,
                "id": 60934,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 5, "opcode": 2, "mask": 2, "args": [10]}, {
                    "wordOffset": 7,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }]
            }, {
                "index": 7,
                "id": 60935,
                "headerWord": 93,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [34, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 176,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 180, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 184,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 60928,
            "scripts": [{
                "index": 0,
                "id": 60928,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 60929,
                "headerWord": 27,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60930, 1, 65526, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [60931, 30, 6, 30]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 204,
                    "args": [60932, 2, 65496, 2]
                }, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60935, 5, 65520, 65531, 5]
                }, {"wordOffset": 22, "opcode": 16, "mask": 236, "args": [60936, 5, 16, 65531, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [60937, 20, 65531, 8, 20]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [45]}, {
                    "wordOffset": 36,
                    "opcode": 16,
                    "mask": 228,
                    "args": [60933, 25, 6, 25]
                }, {"wordOffset": 41, "opcode": 0, "mask": 2, "args": [60]}, {
                    "wordOffset": 43,
                    "opcode": 16,
                    "mask": 228,
                    "args": [60934, 25, 65520, 25]
                }, {"wordOffset": 48, "opcode": 0, "mask": 2, "args": [85]}, {
                    "wordOffset": 50,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 51, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 60930,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [60928, 32767]}]
            }, {
                "index": 3,
                "id": 60931,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [60928, 1, 32767]}]
            }, {
                "index": 4,
                "id": 60932,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60929]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [4096, 3686, 5]
                }, {"wordOffset": 7, "opcode": 7, "mask": 42, "args": [281, 256, 5]}, {
                    "wordOffset": 11,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3686, 4096, 5]
                }, {"wordOffset": 15, "opcode": 7, "mask": 42, "args": [256, 281, 5]}]
            }, {
                "index": 5,
                "id": 60933,
                "headerWord": 28,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [60929, 1]}, {
                    "wordOffset": 4,
                    "opcode": 10,
                    "mask": 12,
                    "args": [4096, 2]
                }, {"wordOffset": 7, "opcode": 4, "mask": 12, "args": [5, 2]}, {
                    "wordOffset": 10,
                    "opcode": 7,
                    "mask": 46,
                    "args": [64, 256, 2, 5]
                }, {"wordOffset": 15, "opcode": 10, "mask": 36, "args": [4096, 5]}, {
                    "wordOffset": 18,
                    "opcode": 4,
                    "mask": 36,
                    "args": [5, 5]
                }, {"wordOffset": 21, "opcode": 7, "mask": 46, "args": [256, 64, 5, 5]}, {
                    "wordOffset": 26,
                    "opcode": 0,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 28, "opcode": 10, "mask": 12, "args": [4096, 2]}, {
                    "wordOffset": 31,
                    "opcode": 4,
                    "mask": 12,
                    "args": [5, 2]
                }, {"wordOffset": 34, "opcode": 7, "mask": 46, "args": [64, 256, 2, 5]}, {
                    "wordOffset": 39,
                    "opcode": 10,
                    "mask": 36,
                    "args": [4096, 5]
                }, {"wordOffset": 42, "opcode": 4, "mask": 36, "args": [5, 5]}, {
                    "wordOffset": 45,
                    "opcode": 7,
                    "mask": 46,
                    "args": [256, 64, 5, 5]
                }]
            }, {
                "index": 6,
                "id": 60934,
                "headerWord": 30,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [60929, 1]}, {
                    "wordOffset": 4,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 6, "opcode": 10, "mask": 12, "args": [4096, 2]}, {
                    "wordOffset": 9,
                    "opcode": 4,
                    "mask": 12,
                    "args": [5, 2]
                }, {"wordOffset": 12, "opcode": 7, "mask": 46, "args": [64, 256, 2, 5]}, {
                    "wordOffset": 17,
                    "opcode": 10,
                    "mask": 36,
                    "args": [4096, 5]
                }, {"wordOffset": 20, "opcode": 4, "mask": 36, "args": [5, 5]}, {
                    "wordOffset": 23,
                    "opcode": 7,
                    "mask": 46,
                    "args": [256, 64, 5, 5]
                }, {"wordOffset": 28, "opcode": 0, "mask": 2, "args": [5]}, {
                    "wordOffset": 30,
                    "opcode": 10,
                    "mask": 12,
                    "args": [4096, 2]
                }, {"wordOffset": 33, "opcode": 4, "mask": 12, "args": [5, 2]}, {
                    "wordOffset": 36,
                    "opcode": 7,
                    "mask": 46,
                    "args": [64, 256, 2, 5]
                }, {"wordOffset": 41, "opcode": 10, "mask": 36, "args": [4096, 5]}, {
                    "wordOffset": 44,
                    "opcode": 4,
                    "mask": 36,
                    "args": [5, 5]
                }, {"wordOffset": 47, "opcode": 7, "mask": 46, "args": [256, 64, 5, 5]}]
            }, {
                "index": 7,
                "id": 60935,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 8,
                "id": 60936,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [60930]}, {
                    "wordOffset": 3,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 5, "opcode": 2, "mask": 2, "args": [10]}, {
                    "wordOffset": 7,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }]
            }, {
                "index": 9,
                "id": 60937,
                "headerWord": 91,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 23, "opcode": 29, "mask": 40, "args": [41, 8]}, {
                    "wordOffset": 26,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 10]
                }, {"wordOffset": 31, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 10]
                }, {"wordOffset": 38, "opcode": 29, "mask": 40, "args": [41, 8]}, {
                    "wordOffset": 41,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 10]
                }, {"wordOffset": 46, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 10]
                }, {"wordOffset": 53, "opcode": 4, "mask": 12, "args": [8, 20]}, {
                    "wordOffset": 56,
                    "opcode": 29,
                    "mask": 40,
                    "args": [41, 6]
                }, {"wordOffset": 59, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 5]}, {
                    "wordOffset": 64,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 6]
                }, {"wordOffset": 67, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 71,
                    "opcode": 29,
                    "mask": 40,
                    "args": [41, 6]
                }, {"wordOffset": 74, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 5]}, {
                    "wordOffset": 79,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 6]
                }, {"wordOffset": 82, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 86,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 87, "opcode": 29, "mask": 40, "args": [41, 8]}, {
                    "wordOffset": 90,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 10]
                }, {"wordOffset": 95, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 98,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 10]
                }, {"wordOffset": 102, "opcode": 29, "mask": 40, "args": [41, 8]}, {
                    "wordOffset": 105,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 10]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 10]
                }, {"wordOffset": 117, "opcode": 4, "mask": 36, "args": [8, 20]}, {
                    "wordOffset": 120,
                    "opcode": 29,
                    "mask": 40,
                    "args": [41, 6]
                }, {"wordOffset": 123, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 5]}, {
                    "wordOffset": 128,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 6]
                }, {"wordOffset": 131, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 135,
                    "opcode": 29,
                    "mask": 40,
                    "args": [41, 6]
                }, {"wordOffset": 138, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 5]}, {
                    "wordOffset": 143,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 6]
                }, {"wordOffset": 146, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 150,
                    "opcode": 29,
                    "mask": 40,
                    "args": [30, 2]
                }, {"wordOffset": 153, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 154,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 158, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}]
            }]
        }
    ],
    "pole": [
        {
            "variantIndex": 0,
            "baseId": 61056,
            "scripts": [{
                "index": 0,
                "id": 61056,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61057,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61060, 15, 2, 19, 15]
                }, {"wordOffset": 17, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 19,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 20, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61058,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61056, 32767]}]
            }, {
                "index": 3,
                "id": 61059,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61056, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61060,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 15, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 23, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 26,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 28, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 36, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61056,
            "scripts": [{
                "index": 0,
                "id": 61056,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61057,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61060, 15, 12, 15]
                }, {"wordOffset": 16, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 18,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 19, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61058,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61056, 32767]}]
            }, {
                "index": 3,
                "id": 61059,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61056, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61060,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61056,
            "scripts": [{
                "index": 0,
                "id": 61056,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61057,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61060, 15, 6, 12, 15]
                }, {"wordOffset": 17, "opcode": 0, "mask": 2, "args": [90]}, {
                    "wordOffset": 19,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 20, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61058,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61056, 32767]}]
            }, {
                "index": 3,
                "id": 61059,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61056, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61060,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 32, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 6, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65504, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 35,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 39, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 43,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 45, "opcode": 4, "mask": 100, "args": [1, 65504, 20]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 6, 20]
                }, {"wordOffset": 53, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 57,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 32, 20]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 70, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 74,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 78, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61056,
            "scripts": [{
                "index": 0,
                "id": 61056,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61057,
                "headerWord": 25,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61060, 30, 30, 22, 30, 40]
                }, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61061, 30, 24, 65532, 30, 10]
                }, {
                    "wordOffset": 25,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61062, 10, 24, 65532, 10, 10]
                }, {
                    "wordOffset": 32,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61061, 30, 24, 65532, 30, 10]
                }, {
                    "wordOffset": 39,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61062, 10, 24, 65532, 10, 10]
                }, {
                    "wordOffset": 46,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61063, 30, 24, 65532, 30, 10]
                }, {
                    "wordOffset": 53,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61064, 10, 24, 65532, 10, 15]
                }, {
                    "wordOffset": 60,
                    "opcode": 16,
                    "mask": 238,
                    "args": [61065, 30, 24, 22, 30, 70]
                }, {"wordOffset": 67, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 68,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61058,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61056, 32767]}]
            }, {
                "index": 3,
                "id": 61059,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61056, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61060,
                "headerWord": 24,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 36, "args": [38, 32767]}, {
                    "wordOffset": 4,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 10]
                }, {"wordOffset": 8, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 5]
                }, {"wordOffset": 16, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 5]
                }, {"wordOffset": 23, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 26,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 5]
                }, {"wordOffset": 30, "opcode": 5, "mask": 42, "args": [32767, 1, 5]}, {
                    "wordOffset": 34,
                    "opcode": 29,
                    "mask": 40,
                    "args": [42, 8]
                }, {"wordOffset": 37, "opcode": 4, "mask": 108, "args": [1, 32767, 65530, 10]}, {
                    "wordOffset": 42,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65510, 10, 10]
                }]
            }, {
                "index": 5,
                "id": 61061,
                "headerWord": 12,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 4,
                    "mask": 40,
                    "args": [2, 2]
                }, {"wordOffset": 8, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [47, 6, 5]
                }, {"wordOffset": 14, "opcode": 4, "mask": 40, "args": [65528, 65528]}, {
                    "wordOffset": 17,
                    "opcode": 29,
                    "mask": 42,
                    "args": [37, 32767, 5]
                }]
            }, {
                "index": 6,
                "id": 61062,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 4, "mask": 40, "args": [65522, 65522]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [39, 32767, 5]
                }, {"wordOffset": 14, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 15,
                    "opcode": 4,
                    "mask": 40,
                    "args": [8, 8]
                }, {"wordOffset": 18, "opcode": 29, "mask": 42, "args": [44, 32767, 5]}]
            }, {
                "index": 7,
                "id": 61063,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 12,
                    "args": [10, 10]
                }, {"wordOffset": 8, "opcode": 4, "mask": 40, "args": [2, 2]}, {
                    "wordOffset": 11,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 29, "mask": 42, "args": [47, 6, 5]}, {
                    "wordOffset": 17,
                    "opcode": 4,
                    "mask": 40,
                    "args": [65528, 65528]
                }, {"wordOffset": 20, "opcode": 29, "mask": 42, "args": [37, 32767, 5]}]
            }, {
                "index": 8,
                "id": 61064,
                "headerWord": 16,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 44,
                    "args": [10, 26, 20]
                }, {"wordOffset": 9, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 11,
                    "opcode": 4,
                    "mask": 40,
                    "args": [65522, 65522]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [39, 32767, 5]}, {
                    "wordOffset": 18,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 19, "opcode": 4, "mask": 40, "args": [8, 8]}, {
                    "wordOffset": 22,
                    "opcode": 29,
                    "mask": 42,
                    "args": [44, 32767, 10]
                }]
            }, {
                "index": 9,
                "id": 61065,
                "headerWord": 45,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 29, "mask": 42, "args": [48, 32767, 5]}, {
                    "wordOffset": 10,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 11, "opcode": 29, "mask": 42, "args": [38, 32767, 5]}, {
                    "wordOffset": 15,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 18, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 5]}, {
                    "wordOffset": 23,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 5]
                }, {"wordOffset": 27, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [31, 2]
                }, {"wordOffset": 31, "opcode": 4, "mask": 12, "args": [3, 5]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 5]
                }, {"wordOffset": 39, "opcode": 29, "mask": 40, "args": [30, 2]}, {
                    "wordOffset": 42,
                    "opcode": 4,
                    "mask": 44,
                    "args": [3, 6, 5]
                }, {"wordOffset": 46, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 50,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 51, "opcode": 29, "mask": 40, "args": [31, 2]}, {
                    "wordOffset": 54,
                    "opcode": 4,
                    "mask": 44,
                    "args": [6, 3, 5]
                }, {"wordOffset": 58, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 5]}, {
                    "wordOffset": 63,
                    "opcode": 29,
                    "mask": 40,
                    "args": [30, 2]
                }, {"wordOffset": 66, "opcode": 4, "mask": 36, "args": [3, 5]}, {
                    "wordOffset": 69,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 5]
                }]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61056,
            "scripts": [{
                "index": 0,
                "id": 61056,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61057,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61058, 1, 65516, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61059, 20, 65516, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61060, 30, 34, 20, 30]
                }, {"wordOffset": 17, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 19,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 20, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61058,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61056, 32767]}]
            }, {
                "index": 3,
                "id": 61059,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61056, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61060,
                "headerWord": 51,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 36, "args": [38, 32767]}, {
                    "wordOffset": 4,
                    "opcode": 29,
                    "mask": 40,
                    "args": [30, 2]
                }, {"wordOffset": 7, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 15, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 5]
                }, {"wordOffset": 22, "opcode": 5, "mask": 42, "args": [32767, 1, 5]}, {
                    "wordOffset": 26,
                    "opcode": 29,
                    "mask": 40,
                    "args": [42, 8]
                }, {"wordOffset": 29, "opcode": 4, "mask": 108, "args": [1, 32767, 65528, 10]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65496, 10, 10]
                }, {"wordOffset": 40, "opcode": 29, "mask": 40, "args": [37, 2]}, {
                    "wordOffset": 43,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 65497, 10]
                }, {"wordOffset": 47, "opcode": 5, "mask": 42, "args": [32767, 65496, 10]}, {
                    "wordOffset": 51,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 65497, 10]
                }, {"wordOffset": 55, "opcode": 5, "mask": 42, "args": [32767, 65496, 10]}, {
                    "wordOffset": 59,
                    "opcode": 5,
                    "mask": 102,
                    "args": [2, 32767, 10, 10]
                }, {"wordOffset": 64, "opcode": 4, "mask": 108, "args": [1, 32767, 65532, 5]}, {
                    "wordOffset": 69,
                    "opcode": 29,
                    "mask": 32,
                    "args": [37]
                }, {"wordOffset": 71, "opcode": 5, "mask": 110, "args": [1, 32767, 65532, 5, 5]}, {
                    "wordOffset": 77,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 81, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 27,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 86, "opcode": 29, "mask": 40, "args": [30, 2]}, {
                    "wordOffset": 89,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 93, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}]
            }]
        }
    ],
    "hot-air-balloon": [
        {
            "variantIndex": 0,
            "baseId": 61184,
            "scripts": [{
                "index": 0,
                "id": 61184,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 15,
                    "opcode": 32,
                    "mask": 8,
                    "args": [32767]
                }, {"wordOffset": 17, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61185,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 16, "mask": 236, "args": [61188, 40, 28, 16, 40]}, {
                    "wordOffset": 19,
                    "opcode": 0,
                    "mask": 2,
                    "args": [90]
                }, {"wordOffset": 21, "opcode": 32, "mask": 8, "args": [32767]}, {
                    "wordOffset": 23,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61186,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61184, 32767]}]
            }, {
                "index": 3,
                "id": 61187,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61185, 32767]}]
            }, {
                "index": 4,
                "id": 61188,
                "headerWord": 23,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 8]
                }, {"wordOffset": 24, "opcode": 36, "mask": 32, "args": [13]}, {
                    "wordOffset": 26,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 30, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 38, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61184,
            "scripts": [{
                "index": 0,
                "id": 61184,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 15,
                    "opcode": 32,
                    "mask": 8,
                    "args": [32767]
                }, {"wordOffset": 17, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61185,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 16, "mask": 204, "args": [61188, 20, 4, 20]}, {
                    "wordOffset": 18,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 20, "opcode": 32, "mask": 8, "args": [32767]}, {
                    "wordOffset": 22,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61186,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61184, 32767]}]
            }, {
                "index": 3,
                "id": 61187,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61185, 32767]}]
            }, {
                "index": 4,
                "id": 61188,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61184,
            "scripts": [{
                "index": 0,
                "id": 61184,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 15,
                    "opcode": 32,
                    "mask": 8,
                    "args": [32767]
                }, {"wordOffset": 17, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61185,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 16, "mask": 236, "args": [61188, 40, 6, 12, 40]}, {
                    "wordOffset": 19,
                    "opcode": 0,
                    "mask": 2,
                    "args": [90]
                }, {"wordOffset": 21, "opcode": 32, "mask": 8, "args": [32767]}, {
                    "wordOffset": 23,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61186,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61184, 32767]}]
            }, {
                "index": 3,
                "id": 61187,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61185, 32767]}]
            }, {
                "index": 4,
                "id": 61188,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 32, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 6, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65504, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 35,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 39, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 43,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 45, "opcode": 4, "mask": 100, "args": [1, 65504, 20]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 6, 20]
                }, {"wordOffset": 53, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 57,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 32, 20]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 70, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 74,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 78, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61184,
            "scripts": [{
                "index": 0,
                "id": 61184,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 15,
                    "opcode": 32,
                    "mask": 8,
                    "args": [32767]
                }, {"wordOffset": 17, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61185,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 16, "mask": 204, "args": [61188, 40, 20, 40]}, {
                    "wordOffset": 18,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 20, "opcode": 32, "mask": 8, "args": [32767]}, {
                    "wordOffset": 22,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61186,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61184, 32767]}]
            }, {
                "index": 3,
                "id": 61187,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61185, 32767]}]
            }, {
                "index": 4,
                "id": 61188,
                "headerWord": 93,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [34, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 176,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 180, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 184,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61184,
            "scripts": [{
                "index": 0,
                "id": 61184,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61186, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61187, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 15,
                    "opcode": 32,
                    "mask": 8,
                    "args": [32767]
                }, {"wordOffset": 17, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61185,
                "headerWord": 23,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61188, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 7,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61189, 15, 65535, 65528, 15]
                }, {"wordOffset": 13, "opcode": 16, "mask": 204, "args": [61192, 1, 8, 1]}, {
                    "wordOffset": 18,
                    "opcode": 0,
                    "mask": 2,
                    "args": [240]
                }, {"wordOffset": 20, "opcode": 32, "mask": 8, "args": [32767]}, {
                    "wordOffset": 22,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61190, 30, 65534, 65488, 30]
                }, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61191, 15, 65535, 65528, 15]
                }, {"wordOffset": 34, "opcode": 16, "mask": 204, "args": [61193, 1, 8, 1]}, {
                    "wordOffset": 39,
                    "opcode": 0,
                    "mask": 2,
                    "args": [100]
                }, {"wordOffset": 41, "opcode": 32, "mask": 8, "args": [32767]}, {
                    "wordOffset": 43,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61186,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61184, 32767]}]
            }, {
                "index": 3,
                "id": 61187,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61185, 32767]}]
            }, {
                "index": 4,
                "id": 61188,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61184]}, {
                    "wordOffset": 3,
                    "opcode": 5,
                    "mask": 14,
                    "args": [65516, 60, 60]
                }, {"wordOffset": 7, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 8,
                    "opcode": 5,
                    "mask": 46,
                    "args": [65516, 65520, 30, 30]
                }, {"wordOffset": 13, "opcode": 5, "mask": 46, "args": [65520, 65516, 30, 30]}]
            }, {
                "index": 5,
                "id": 61189,
                "headerWord": 13,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61185]}, {
                    "wordOffset": 3,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61194, 1, 14, 1]
                }, {"wordOffset": 8, "opcode": 5, "mask": 14, "args": [65516, 60, 60]}, {
                    "wordOffset": 12,
                    "opcode": 27,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 13, "opcode": 5, "mask": 46, "args": [65516, 65520, 30, 30]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 46,
                    "args": [65520, 65516, 30, 30]
                }]
            }, {
                "index": 6,
                "id": 61190,
                "headerWord": 5,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61184]}, {
                    "wordOffset": 3,
                    "opcode": 5,
                    "mask": 38,
                    "args": [65516, 60, 32767]
                }]
            }, {
                "index": 7,
                "id": 61191,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61185]}, {
                    "wordOffset": 3,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61195, 1, 14, 1]
                }, {"wordOffset": 8, "opcode": 5, "mask": 38, "args": [65516, 60, 32767]}]
            }, {
                "index": 8,
                "id": 61192,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61186]}, {
                    "wordOffset": 3,
                    "opcode": 7,
                    "mask": 44,
                    "args": [307, 307, 55]
                }, {"wordOffset": 7, "opcode": 10, "mask": 46, "args": [2457, 2457, 5, 5]}, {
                    "wordOffset": 12,
                    "opcode": 10,
                    "mask": 44,
                    "args": [2457, 1024, 55]
                }, {"wordOffset": 16, "opcode": 7, "mask": 46, "args": [307, 230, 50, 60]}, {
                    "wordOffset": 21,
                    "opcode": 27,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 22, "opcode": 7, "mask": 44, "args": [230, 256, 25]}, {
                    "wordOffset": 26,
                    "opcode": 10,
                    "mask": 46,
                    "args": [1024, 2048, 25, 30]
                }, {"wordOffset": 31, "opcode": 7, "mask": 44, "args": [256, 230, 25]}, {
                    "wordOffset": 35,
                    "opcode": 10,
                    "mask": 46,
                    "args": [2048, 1024, 25, 30]
                }]
            }, {
                "index": 9,
                "id": 61193,
                "headerWord": 8,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61186]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [1024, 2457, 55]
                }, {"wordOffset": 7, "opcode": 7, "mask": 46, "args": [230, 307, 55, 55]}, {
                    "wordOffset": 12,
                    "opcode": 10,
                    "mask": 46,
                    "args": [2457, 3276, 5, 5]
                }]
            }, {
                "index": 10,
                "id": 61194,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 36, "args": [30, 32767]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [30]
                }, {"wordOffset": 6, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 29,
                    "mask": 42,
                    "args": [33, 2, 10]
                }, {"wordOffset": 11, "opcode": 29, "mask": 42, "args": [30, 2, 10]}]
            }, {
                "index": 11,
                "id": 61195,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 36, "args": [30, 32767]}, {
                    "wordOffset": 4,
                    "opcode": 29,
                    "mask": 42,
                    "args": [33, 2, 10]
                }, {"wordOffset": 8, "opcode": 29, "mask": 42, "args": [30, 2, 10]}, {
                    "wordOffset": 12,
                    "opcode": 29,
                    "mask": 42,
                    "args": [33, 2, 10]
                }, {"wordOffset": 16, "opcode": 29, "mask": 32, "args": [30]}, {
                    "wordOffset": 18,
                    "opcode": 27,
                    "mask": 8,
                    "args": [32767]
                }, {"wordOffset": 20, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 24,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }]
        }
    ],
    "obstacle-course": [
        {
            "variantIndex": 0,
            "baseId": 61312,
            "scripts": [{
                "index": 0,
                "id": 61312,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61313,
                "headerWord": 17,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61316, 50, 65531, 65496, 50]
                }, {"wordOffset": 17, "opcode": 16, "mask": 236, "args": [61317, 40, 65506, 36, 40]}, {
                    "wordOffset": 23,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61318, 40, 65528, 65498, 40]
                }, {"wordOffset": 29, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 31,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 32, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61314,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61312, 32767]}]
            }, {
                "index": 3,
                "id": 61315,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61312, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61316,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61313, 32767]}]
            }, {
                "index": 5,
                "id": 61317,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 15, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 23, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 26,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 28, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 36, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }, {
                "index": 6,
                "id": 61318,
                "headerWord": 7,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61312,
            "scripts": [{
                "index": 0,
                "id": 61312,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61313,
                "headerWord": 17,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61316, 50, 65531, 65496, 50]
                }, {"wordOffset": 17, "opcode": 16, "mask": 236, "args": [61317, 15, 16, 2, 15]}, {
                    "wordOffset": 23,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61318, 40, 65528, 65498, 40]
                }, {"wordOffset": 29, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 31,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 32, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61314,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61312, 32767]}]
            }, {
                "index": 3,
                "id": 61315,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61312, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61316,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61313, 32767]}]
            }, {
                "index": 5,
                "id": 61317,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }, {
                "index": 6,
                "id": 61318,
                "headerWord": 7,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61312,
            "scripts": [{
                "index": 0,
                "id": 61312,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61313,
                "headerWord": 17,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61316, 50, 65531, 65496, 50]
                }, {"wordOffset": 17, "opcode": 16, "mask": 204, "args": [61317, 15, 65534, 15]}, {
                    "wordOffset": 22,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61318, 40, 65532, 65498, 40]
                }, {"wordOffset": 28, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 30,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 31, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61314,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61312, 32767]}]
            }, {
                "index": 3,
                "id": 61315,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61312, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61316,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61313, 32767]}]
            }, {
                "index": 5,
                "id": 61317,
                "headerWord": 39,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 16, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 8, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65520, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 35,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 39, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 41,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65520, 20]
                }, {"wordOffset": 45, "opcode": 5, "mask": 76, "args": [2, 65528, 20]}, {
                    "wordOffset": 49,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 53, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 57,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 16, 20]
                }, {"wordOffset": 62, "opcode": 5, "mask": 100, "args": [1, 32767, 20]}, {
                    "wordOffset": 66,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 70, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}]
            }, {
                "index": 6,
                "id": 61318,
                "headerWord": 41,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65524, 15]
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [42, 32767, 7]}, {
                    "wordOffset": 16,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 8]
                }, {"wordOffset": 20, "opcode": 4, "mask": 108, "args": [2, 32767, 12, 15]}, {
                    "wordOffset": 25,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 7]
                }, {"wordOffset": 29, "opcode": 29, "mask": 42, "args": [43, 32767, 8]}, {
                    "wordOffset": 33,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 34, "opcode": 4, "mask": 44, "args": [32767, 13, 2]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 10]
                }, {"wordOffset": 42, "opcode": 4, "mask": 100, "args": [1, 12, 15]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 7]
                }, {"wordOffset": 50, "opcode": 29, "mask": 42, "args": [43, 32767, 8]}, {
                    "wordOffset": 54,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65524, 15]
                }, {"wordOffset": 59, "opcode": 29, "mask": 42, "args": [42, 32767, 7]}, {
                    "wordOffset": 63,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 8]
                }, {"wordOffset": 67, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 68,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65523, 2]
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [34, 32767, 10]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61312,
            "scripts": [{
                "index": 0,
                "id": 61312,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61313,
                "headerWord": 17,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61316, 50, 65531, 65496, 50]
                }, {"wordOffset": 17, "opcode": 16, "mask": 236, "args": [61317, 60, 40, 40, 60]}, {
                    "wordOffset": 23,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61318, 40, 65532, 65498, 40]
                }, {"wordOffset": 29, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 31,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 32, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61314,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61312, 32767]}]
            }, {
                "index": 3,
                "id": 61315,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61312, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61316,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61313, 32767]}]
            }, {
                "index": 5,
                "id": 61317,
                "headerWord": 93,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [34, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 176,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 180, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 184,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }]
            }, {
                "index": 6,
                "id": 61318,
                "headerWord": 93,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }, {"wordOffset": 14, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 7]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 25,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 29, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 7]
                }, {"wordOffset": 37, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 44, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 48, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 53,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 59, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 62,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 67, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 72,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 75, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 80,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 86, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 90,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 95, "opcode": 4, "mask": 108, "args": [1, 32767, 65532, 5]}, {
                    "wordOffset": 100,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 106, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 111,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 114, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 119,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 124, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 127,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 133, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 137,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 142, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 143,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 146, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 150,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 154, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 158,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 162, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 166,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 169, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 173,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 177, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 181,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 185, "opcode": 29, "mask": 42, "args": [35, 2, 10]}]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61312,
            "scripts": [{
                "index": 0,
                "id": 61312,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61313,
                "headerWord": 51,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61314, 5, 65524, 5]
                }, {"wordOffset": 6, "opcode": 16, "mask": 204, "args": [61315, 20, 65524, 20]}, {
                    "wordOffset": 11,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61316, 50, 65531, 65496, 50]
                }, {"wordOffset": 17, "opcode": 16, "mask": 236, "args": [61317, 10, 20, 4, 10]}, {
                    "wordOffset": 23,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61319, 1, 44, 10, 1]
                }, {"wordOffset": 29, "opcode": 0, "mask": 2, "args": [60]}, {
                    "wordOffset": 31,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61320, 40, 44, 10, 40]
                }, {"wordOffset": 37, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 39,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61318, 30, 20, 4, 30]
                }, {"wordOffset": 45, "opcode": 0, "mask": 2, "args": [50]}, {
                    "wordOffset": 47,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61321, 40, 65528, 65498, 40]
                }, {"wordOffset": 53, "opcode": 0, "mask": 2, "args": [90]}, {
                    "wordOffset": 55,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 56, "opcode": 16, "mask": 204, "args": [61314, 5, 65524, 5]}, {
                    "wordOffset": 61,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61315, 20, 65524, 20]
                }, {
                    "wordOffset": 66,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61316, 50, 65531, 65496, 50]
                }, {"wordOffset": 72, "opcode": 16, "mask": 236, "args": [61317, 10, 20, 4, 10]}, {
                    "wordOffset": 78,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61322, 40, 44, 10, 40]
                }, {"wordOffset": 84, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 86,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61318, 30, 20, 4, 30]
                }, {"wordOffset": 92, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 94,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61323, 1, 44, 10, 1]
                }, {"wordOffset": 100, "opcode": 0, "mask": 2, "args": [120]}, {
                    "wordOffset": 102,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 103, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61314,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61312, 32767]}]
            }, {
                "index": 3,
                "id": 61315,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61312, 1, 32767]}]
            }, {
                "index": 4,
                "id": 61316,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61313, 32767]}]
            }, {
                "index": 5,
                "id": 61317,
                "headerWord": 40,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 4, "mask": 100, "args": [2, 65486, 45]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 108,
                    "args": [1, 65534, 2, 45]
                }, {"wordOffset": 16, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 20,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 24, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 32, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 42,
                    "args": [38, 32767, 5]
                }, {"wordOffset": 40, "opcode": 4, "mask": 12, "args": [4, 10]}, {
                    "wordOffset": 43,
                    "opcode": 5,
                    "mask": 14,
                    "args": [2, 10, 10]
                }, {"wordOffset": 47, "opcode": 4, "mask": 108, "args": [2, 32767, 8, 10]}, {
                    "wordOffset": 52,
                    "opcode": 5,
                    "mask": 108,
                    "args": [1, 32767, 12, 10]
                }, {"wordOffset": 57, "opcode": 29, "mask": 34, "args": [36, 5]}, {
                    "wordOffset": 60,
                    "opcode": 29,
                    "mask": 42,
                    "args": [36, 4, 5]
                }, {"wordOffset": 64, "opcode": 4, "mask": 108, "args": [1, 32767, 22, 5]}, {
                    "wordOffset": 69,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 32, 5, 5]
                }, {"wordOffset": 75, "opcode": 29, "mask": 40, "args": [33, 32767]}, {
                    "wordOffset": 78,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 28, 2, 5]
                }]
            }, {
                "index": 6,
                "id": 61318,
                "headerWord": 50,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [33, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 4, "mask": 104, "args": [1, 22, 22]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 46,
                    "args": [28, 36, 3, 5]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 30, 2, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 36, 3, 10]
                }, {"wordOffset": 26, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 27,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65484, 60]
                }, {"wordOffset": 32, "opcode": 5, "mask": 108, "args": [1, 32767, 32, 60]}, {
                    "wordOffset": 37,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 41, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 45,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 49, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 53,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 57, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 61,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 32767, 5]
                }, {"wordOffset": 65, "opcode": 5, "mask": 100, "args": [1, 32767, 30]}, {
                    "wordOffset": 69,
                    "opcode": 29,
                    "mask": 42,
                    "args": [47, 32767, 10]
                }, {"wordOffset": 73, "opcode": 29, "mask": 42, "args": [48, 32767, 10]}, {
                    "wordOffset": 77,
                    "opcode": 29,
                    "mask": 42,
                    "args": [47, 32767, 10]
                }, {"wordOffset": 81, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 83,
                    "opcode": 5,
                    "mask": 108,
                    "args": [2, 32767, 65534, 20]
                }, {"wordOffset": 88, "opcode": 4, "mask": 108, "args": [1, 32767, 65486, 20]}, {
                    "wordOffset": 93,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 97, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}]
            }, {
                "index": 7,
                "id": 61319,
                "headerWord": 18,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 5,
                    "mask": 76,
                    "args": [1, 65470, 60]
                }, {"wordOffset": 11, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 15,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 19, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 23,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 27, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 31,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }]
            }, {
                "index": 8,
                "id": 61320,
                "headerWord": 26,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 5,
                    "mask": 44,
                    "args": [65470, 65472, 10]
                }, {"wordOffset": 11, "opcode": 4, "mask": 12, "args": [65532, 10]}, {
                    "wordOffset": 14,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 18, "opcode": 4, "mask": 44, "args": [32767, 65484, 60]}, {
                    "wordOffset": 22,
                    "opcode": 5,
                    "mask": 44,
                    "args": [65474, 65488, 60]
                }, {"wordOffset": 26, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 30,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 34, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 42, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }]
            }, {
                "index": 9,
                "id": 61321,
                "headerWord": 33,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 29,
                    "mask": 40,
                    "args": [41, 8]
                }, {"wordOffset": 10, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 10]}, {
                    "wordOffset": 15,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 10]
                }, {"wordOffset": 19, "opcode": 29, "mask": 40, "args": [46, 32767]}, {
                    "wordOffset": 22,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 26, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 30,
                    "opcode": 29,
                    "mask": 40,
                    "args": [30, 32767]
                }, {"wordOffset": 33, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 27,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 46, "opcode": 29, "mask": 40, "args": [38, 32767]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 53, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}]
            }, {
                "index": 10,
                "id": 61322,
                "headerWord": 40,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 29,
                    "mask": 40,
                    "args": [41, 8]
                }, {"wordOffset": 10, "opcode": 4, "mask": 40, "args": [65484, 65484]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 46,
                    "args": [65488, 65484, 5, 10]
                }, {"wordOffset": 18, "opcode": 5, "mask": 46, "args": [32767, 65488, 5, 10]}, {
                    "wordOffset": 23,
                    "opcode": 5,
                    "mask": 46,
                    "args": [65488, 65484, 5, 10]
                }, {"wordOffset": 28, "opcode": 5, "mask": 46, "args": [32767, 65488, 5, 10]}, {
                    "wordOffset": 33,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 35, "opcode": 5, "mask": 44, "args": [65488, 65474, 60]}, {
                    "wordOffset": 39,
                    "opcode": 4,
                    "mask": 36,
                    "args": [65484, 60]
                }, {"wordOffset": 42, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 50, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 54,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 58, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 62,
                    "opcode": 5,
                    "mask": 108,
                    "args": [1, 65474, 65472, 10]
                }, {"wordOffset": 67, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 71,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}]
            }, {
                "index": 11,
                "id": 61323,
                "headerWord": 35,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 5,
                    "mask": 108,
                    "args": [1, 65470, 65482, 5]
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 16,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 65482, 75]
                }, {"wordOffset": 20, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 24,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 28, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 32,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 36, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 40,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 44, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 48,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 52, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 53,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 32767]
                }, {"wordOffset": 56, "opcode": 5, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 59,
                    "opcode": 5,
                    "mask": 10,
                    "args": [1, 10]
                }]
            }]
        }
    ],
    "coffee-cup-ride": [
        {
            "variantIndex": 0,
            "baseId": 61440,
            "scripts": [{
                "index": 0,
                "id": 61440,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 32, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 33,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61441,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61447, 20, 24, 20, 20]
                }, {"wordOffset": 36, "opcode": 16, "mask": 236, "args": [61448, 20, 65528, 42, 20]}, {
                    "wordOffset": 42,
                    "opcode": 0,
                    "mask": 2,
                    "args": [60]
                }, {"wordOffset": 44, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61442,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61441, 32767]}]
            }, {
                "index": 3,
                "id": 61443,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 4,
                "id": 61444,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 1]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 5,
                "id": 61445,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 6]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 6,
                "id": 61446,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 7]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 7,
                "id": 61447,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 14, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 25,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 27, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 35, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 39,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }, {
                "index": 8,
                "id": 61448,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 12, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61440,
            "scripts": [{
                "index": 0,
                "id": 61440,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 32, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 33,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61441,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61447, 10, 20, 65524, 10]
                }, {"wordOffset": 36, "opcode": 16, "mask": 236, "args": [61448, 10, 65516, 8, 10]}, {
                    "wordOffset": 42,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 44, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61442,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61441, 32767]}]
            }, {
                "index": 3,
                "id": 61443,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 4,
                "id": 61444,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 1]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 5,
                "id": 61445,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 6]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 6,
                "id": 61446,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 7]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 7,
                "id": 61447,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }, {
                "index": 8,
                "id": 61448,
                "headerWord": 7,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61440,
            "scripts": [{
                "index": 0,
                "id": 61440,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 32, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 33,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61441,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 35, 65516, 14, 35]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 25, 65516, 6, 25]}, {
                    "wordOffset": 30,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61447, 20, 4, 22, 20]
                }, {"wordOffset": 36, "opcode": 16, "mask": 236, "args": [61448, 40, 65528, 40, 40]}, {
                    "wordOffset": 42,
                    "opcode": 0,
                    "mask": 2,
                    "args": [90]
                }, {"wordOffset": 44, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61442,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61441, 32767]}]
            }, {
                "index": 3,
                "id": 61443,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 4,
                "id": 61444,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 1]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 5,
                "id": 61445,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 6]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 6,
                "id": 61446,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 7]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 7,
                "id": 61447,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 26, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 65532, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65510, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 108,
                    "args": [1, 32767, 65528, 20]
                }, {"wordOffset": 32, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 40, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 44,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 46, "opcode": 4, "mask": 100, "args": [1, 32767, 20]}, {
                    "wordOffset": 50,
                    "opcode": 5,
                    "mask": 108,
                    "args": [2, 32767, 65532, 20]
                }, {"wordOffset": 55, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 59,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 63, "opcode": 4, "mask": 108, "args": [2, 32767, 26, 20]}, {
                    "wordOffset": 68,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 76,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 80, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}]
            }, {
                "index": 8,
                "id": 61448,
                "headerWord": 41,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65516, 20]
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 16,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 20, "opcode": 4, "mask": 108, "args": [2, 32767, 20, 15]}, {
                    "wordOffset": 25,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 7]
                }, {"wordOffset": 29, "opcode": 29, "mask": 42, "args": [43, 32767, 8]}, {
                    "wordOffset": 33,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 34, "opcode": 4, "mask": 44, "args": [32767, 21, 2]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 10]
                }, {"wordOffset": 42, "opcode": 4, "mask": 100, "args": [1, 20, 20]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 10]
                }, {"wordOffset": 50, "opcode": 29, "mask": 42, "args": [43, 32767, 10]}, {
                    "wordOffset": 54,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65516, 15]
                }, {"wordOffset": 59, "opcode": 29, "mask": 42, "args": [42, 32767, 7]}, {
                    "wordOffset": 63,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 8]
                }, {"wordOffset": 67, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 68,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65515, 2]
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [47, 32767, 10]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61440,
            "scripts": [{
                "index": 0,
                "id": 61440,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 32, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 33,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61441,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61443, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61444, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61445, 35, 65516, 14, 35]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61446, 25, 65516, 6, 25]}, {
                    "wordOffset": 30,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61447, 20, 20, 22, 20]
                }, {"wordOffset": 36, "opcode": 16, "mask": 236, "args": [61448, 40, 65516, 40, 40]}, {
                    "wordOffset": 42,
                    "opcode": 0,
                    "mask": 2,
                    "args": [90]
                }, {"wordOffset": 44, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61442,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61441, 32767]}]
            }, {
                "index": 3,
                "id": 61443,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 4,
                "id": 61444,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 1]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 5,
                "id": 61445,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 6]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 6,
                "id": 61446,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 7]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 7,
                "id": 61447,
                "headerWord": 93,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [34, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [34, 2, 10]}, {
                    "wordOffset": 176,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 180, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 184,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 2, 10]
                }]
            }, {
                "index": 8,
                "id": 61448,
                "headerWord": 93,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }, {"wordOffset": 14, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 7]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 25,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 29, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 7]
                }, {"wordOffset": 37, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 44, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 48, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 53,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 59, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 62,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 67, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 72,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 75, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 80,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 86, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 90,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 95, "opcode": 4, "mask": 108, "args": [1, 32767, 65532, 5]}, {
                    "wordOffset": 100,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 106, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 111,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 114, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 119,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 124, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 127,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 133, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 137,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 142, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 143,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 146, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 150,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 154, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 158,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 162, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 166,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 169, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 173,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 177, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 181,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 185, "opcode": 29, "mask": 42, "args": [35, 2, 10]}]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61440,
            "scripts": [{
                "index": 0,
                "id": 61440,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61455, 15, 20, 65534, 15]
                }, {"wordOffset": 12, "opcode": 16, "mask": 236, "args": [61456, 5, 20, 65526, 5]}, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61457, 15, 65516, 14, 15]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [61458, 5, 65516, 6, 5]}, {
                    "wordOffset": 30,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 32, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 33,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 61441,
                "headerWord": 23,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61442, 1, 14, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61443, 5, 65530, 5]
                }, {"wordOffset": 11, "opcode": 16, "mask": 204, "args": [61449, 20, 65530, 20]}, {
                    "wordOffset": 16,
                    "opcode": 0,
                    "mask": 2,
                    "args": [60]
                }, {"wordOffset": 18, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 19,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61442, 1, 14, 1]
                }, {"wordOffset": 24, "opcode": 16, "mask": 204, "args": [61444, 20, 65530, 20]}, {
                    "wordOffset": 29,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61450, 5, 65530, 5]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [60]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61442,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61441, 32767]}]
            }, {
                "index": 3,
                "id": 61443,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 196, "args": [61445, 10, 10]}, {
                    "wordOffset": 5,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61447, 65528]
                }, {"wordOffset": 8, "opcode": 16, "mask": 204, "args": [61459, 5, 65526, 5]}, {
                    "wordOffset": 13,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65508, 30]
                }, {"wordOffset": 17, "opcode": 5, "mask": 102, "args": [2, 10, 30, 30]}, {
                    "wordOffset": 22,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 28, 30]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [1, 32767, 10, 30, 30]}]
            }, {
                "index": 4,
                "id": 61444,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 196, "args": [61446, 10, 10]}, {
                    "wordOffset": 5,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61448, 65528]
                }, {"wordOffset": 8, "opcode": 16, "mask": 204, "args": [61460, 5, 65526, 5]}, {
                    "wordOffset": 13,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 28, 30]
                }, {"wordOffset": 17, "opcode": 5, "mask": 110, "args": [2, 10, 20, 30, 30]}, {
                    "wordOffset": 23,
                    "opcode": 4,
                    "mask": 76,
                    "args": [2, 65508, 30]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [1, 20, 10, 30, 30]}]
            }, {
                "index": 5,
                "id": 61445,
                "headerWord": 8,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [10, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [8, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 34,
                    "args": [6, 20]
                }]
            }, {
                "index": 6,
                "id": 61446,
                "headerWord": 8,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [4, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [2, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [20]
                }]
            }, {
                "index": 7,
                "id": 61447,
                "headerWord": 8,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [11, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [9, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 34,
                    "args": [7, 20]
                }]
            }, {
                "index": 8,
                "id": 61448,
                "headerWord": 8,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [5, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [3, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 20]
                }]
            }, {
                "index": 9,
                "id": 61449,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 196, "args": [61451, 10, 10]}, {
                    "wordOffset": 5,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61453, 65528]
                }, {"wordOffset": 8, "opcode": 16, "mask": 204, "args": [61461, 5, 65526, 5]}, {
                    "wordOffset": 13,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 28, 30]
                }, {"wordOffset": 17, "opcode": 5, "mask": 110, "args": [2, 10, 20, 30, 30]}, {
                    "wordOffset": 23,
                    "opcode": 4,
                    "mask": 76,
                    "args": [2, 65508, 30]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [1, 20, 10, 30, 30]}]
            }, {
                "index": 10,
                "id": 61450,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 196, "args": [61445, 10, 10]}, {
                    "wordOffset": 5,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61454, 65528]
                }, {"wordOffset": 8, "opcode": 16, "mask": 204, "args": [61462, 5, 65526, 5]}, {
                    "wordOffset": 13,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65508, 30]
                }, {"wordOffset": 17, "opcode": 5, "mask": 102, "args": [2, 10, 30, 30]}, {
                    "wordOffset": 22,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 28, 30]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [1, 32767, 10, 30, 30]}]
            }, {
                "index": 11,
                "id": 61451,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [4, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [2, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [20]
                }]
            }, {
                "index": 12,
                "id": 61452,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [10, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [8, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 34,
                    "args": [6, 20]
                }]
            }, {
                "index": 13,
                "id": 61453,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [5, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [3, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 20]
                }]
            }, {
                "index": 14,
                "id": 61454,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 34,
                    "args": [11, 20]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [9, 20]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 34,
                    "args": [7, 20]
                }]
            }, {
                "index": 15,
                "id": 61455,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61440]}, {
                    "wordOffset": 3,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 16,
                "id": 61456,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 1]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 17,
                "id": 61457,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 6]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 18,
                "id": 61458,
                "headerWord": 4,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61440, 7]}, {
                    "wordOffset": 4,
                    "opcode": 0,
                    "mask": 2,
                    "args": [32767]
                }]
            }, {
                "index": 19,
                "id": 61459,
                "headerWord": 6,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [49, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 34,
                    "args": [1, 30]
                }, {"wordOffset": 8, "opcode": 13, "mask": 2, "args": [30]}]
            }, {
                "index": 20,
                "id": 61460,
                "headerWord": 12,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 29, "mask": 42, "args": [45, 8, 20]}, {
                    "wordOffset": 11,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [36, 2, 20]}, {
                    "wordOffset": 16,
                    "opcode": 29,
                    "mask": 42,
                    "args": [45, 8, 20]
                }]
            }, {
                "index": 21,
                "id": 61461,
                "headerWord": 15,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 29,
                    "mask": 42,
                    "args": [45, 8, 20]
                }, {"wordOffset": 12, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 14,
                    "opcode": 29,
                    "mask": 42,
                    "args": [36, 2, 20]
                }, {"wordOffset": 18, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 19,
                    "opcode": 29,
                    "mask": 42,
                    "args": [45, 8, 20]
                }]
            }, {
                "index": 22,
                "id": 61462,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 29, "mask": 40, "args": [49, 32767]}, {
                    "wordOffset": 9,
                    "opcode": 13,
                    "mask": 34,
                    "args": [1, 30]
                }, {"wordOffset": 12, "opcode": 13, "mask": 2, "args": [30]}]
            }]
        }
    ],
    "ferris-wheel": [
        {
            "variantIndex": 0,
            "baseId": 61568,
            "scripts": [{
                "index": 0,
                "id": 61568,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {
                    "wordOffset": 17,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 65507, 65517, 5]
                }, {"wordOffset": 23, "opcode": 16, "mask": 204, "args": [61573, 5, 6, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 29, 65517, 5]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61569,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61575, 40, 50, 36, 40]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [61576, 40, 65520, 40, 40]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {
                    "wordOffset": 29,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 65507, 65517, 5]
                }, {"wordOffset": 35, "opcode": 16, "mask": 204, "args": [61573, 5, 6, 5]}, {
                    "wordOffset": 40,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 29, 65517, 5]
                }, {"wordOffset": 46, "opcode": 0, "mask": 2, "args": [240]}, {
                    "wordOffset": 48,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 49, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61570,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61571, 32767]}]
            }, {
                "index": 3,
                "id": 61571,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61570, 32767]}]
            }, {
                "index": 4,
                "id": 61572,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61572, 32767]}]
            }, {
                "index": 5,
                "id": 61573,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61568, 32767]}]
            }, {
                "index": 6,
                "id": 61574,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61569, 32767]}]
            }, {
                "index": 7,
                "id": 61575,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 14, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 25,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 27, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 35, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 39,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }, {
                "index": 8,
                "id": 61576,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 46, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 12, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61568,
            "scripts": [{
                "index": 0,
                "id": 61568,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61574, 5, 65486, 5]
                }, {
                    "wordOffset": 17,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61575, 5, 65507, 65517, 5]
                }, {"wordOffset": 23, "opcode": 16, "mask": 204, "args": [61574, 5, 6, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61575, 5, 29, 65517, 5]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61569,
                "headerWord": 29,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61574, 5, 65486, 5]
                }, {"wordOffset": 17, "opcode": 16, "mask": 204, "args": [61573, 7, 65486, 7]}, {
                    "wordOffset": 22,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61575, 5, 65507, 65517, 5]
                }, {"wordOffset": 28, "opcode": 16, "mask": 204, "args": [61574, 5, 6, 5]}, {
                    "wordOffset": 33,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 7, 6, 7]
                }, {"wordOffset": 38, "opcode": 16, "mask": 236, "args": [61575, 5, 29, 65517, 5]}, {
                    "wordOffset": 44,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61578, 6, 65492, 6]
                }, {"wordOffset": 49, "opcode": 16, "mask": 204, "args": [61577, 6, 12, 6]}, {
                    "wordOffset": 54,
                    "opcode": 0,
                    "mask": 2,
                    "args": [240]
                }, {"wordOffset": 56, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 57,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61570,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61571, 32767]}]
            }, {
                "index": 3,
                "id": 61571,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61570, 32767]}]
            }, {
                "index": 4,
                "id": 61572,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61572, 32767]}]
            }, {
                "index": 5,
                "id": 61573,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61568, 1, 32767]}]
            }, {
                "index": 6,
                "id": 61574,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61568, 32767]}]
            }, {
                "index": 7,
                "id": 61575,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61569, 32767]}]
            }, {
                "index": 8,
                "id": 61576,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61568, 1, 32767]}]
            }, {
                "index": 9,
                "id": 61577,
                "headerWord": 29,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 40, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 42,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 45, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 47,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }, {
                "index": 10,
                "id": 61578,
                "headerWord": 7,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61568,
            "scripts": [{
                "index": 0,
                "id": 61568,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {
                    "wordOffset": 17,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 65507, 65517, 5]
                }, {"wordOffset": 23, "opcode": 16, "mask": 204, "args": [61573, 5, 6, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 29, 65517, 5]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61569,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61575, 10, 65522, 36, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [61576, 10, 28, 40, 10]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {
                    "wordOffset": 29,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 65507, 65517, 5]
                }, {"wordOffset": 35, "opcode": 16, "mask": 204, "args": [61573, 5, 6, 5]}, {
                    "wordOffset": 40,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 29, 65517, 5]
                }, {"wordOffset": 46, "opcode": 0, "mask": 2, "args": [240]}, {
                    "wordOffset": 48,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 49, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61570,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61571, 32767]}]
            }, {
                "index": 3,
                "id": 61571,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61570, 32767]}]
            }, {
                "index": 4,
                "id": 61572,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61572, 32767]}]
            }, {
                "index": 5,
                "id": 61573,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61568, 32767]}]
            }, {
                "index": 6,
                "id": 61574,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61569, 32767]}]
            }, {
                "index": 7,
                "id": 61575,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 6, "mask": 34, "args": [65518, 10]}, {
                    "wordOffset": 10,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65518, 10]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 18, 10]}, {
                    "wordOffset": 27,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 35,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 36, "opcode": 4, "mask": 44, "args": [32767, 19, 2]}, {
                    "wordOffset": 40,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 5]
                }, {"wordOffset": 44, "opcode": 4, "mask": 100, "args": [1, 19, 10]}, {
                    "wordOffset": 48,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 52, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 56,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65518, 10]
                }, {"wordOffset": 61, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 65,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 69, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 70,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65517, 2]
                }, {"wordOffset": 74, "opcode": 29, "mask": 42, "args": [47, 32767, 5]}]
            }, {
                "index": 8,
                "id": 61576,
                "headerWord": 43,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65518, 15]
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [42, 32767, 7]}, {
                    "wordOffset": 16,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 8]
                }, {"wordOffset": 20, "opcode": 4, "mask": 108, "args": [2, 32767, 18, 10]}, {
                    "wordOffset": 25,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 29, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 33,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 34, "opcode": 4, "mask": 44, "args": [32767, 19, 2]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 5]
                }, {"wordOffset": 42, "opcode": 4, "mask": 100, "args": [1, 19, 10]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 50, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 54,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65518, 10]
                }, {"wordOffset": 59, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 63,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 67, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 68,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65517, 2]
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [47, 32767, 5]}, {
                    "wordOffset": 76,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 32767, 5]
                }]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61568,
            "scripts": [{
                "index": 0,
                "id": 61568,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {
                    "wordOffset": 17,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 65507, 65517, 5]
                }, {"wordOffset": 23, "opcode": 16, "mask": 204, "args": [61573, 5, 6, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 29, 65517, 5]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61569,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61575, 10, 65518, 40, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [61576, 30, 34, 40, 30]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {
                    "wordOffset": 29,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 65507, 65517, 5]
                }, {"wordOffset": 35, "opcode": 16, "mask": 204, "args": [61573, 5, 6, 5]}, {
                    "wordOffset": 40,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61574, 5, 29, 65517, 5]
                }, {"wordOffset": 46, "opcode": 0, "mask": 2, "args": [240]}, {
                    "wordOffset": 48,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 49, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61570,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61571, 32767]}]
            }, {
                "index": 3,
                "id": 61571,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61570, 32767]}]
            }, {
                "index": 4,
                "id": 61572,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61572, 32767]}]
            }, {
                "index": 5,
                "id": 61573,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61568, 32767]}]
            }, {
                "index": 6,
                "id": 61574,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61569, 32767]}]
            }, {
                "index": 7,
                "id": 61575,
                "headerWord": 87,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [35, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [35, 2, 5]}]
            }, {
                "index": 8,
                "id": 61576,
                "headerWord": 87,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }, {"wordOffset": 14, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 7]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 25,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 29, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 7]
                }, {"wordOffset": 37, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 44, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 48, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 53,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 59, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 62,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 67, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 72,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 75, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 80,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 86, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 90,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 95, "opcode": 4, "mask": 108, "args": [1, 32767, 65532, 5]}, {
                    "wordOffset": 100,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 106, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 111,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 114, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 119,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 124, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 127,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 133, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 137,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 142, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 143,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 146, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 150,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 154, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 158,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 162, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 166,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 169, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 173,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61568,
            "scripts": [{
                "index": 0,
                "id": 61568,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61579, 65513]
                }, {"wordOffset": 9, "opcode": 16, "mask": 136, "args": [61580, 65513]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61581, 5, 65486, 5]
                }, {
                    "wordOffset": 17,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61582, 5, 65507, 65517, 5]
                }, {"wordOffset": 23, "opcode": 16, "mask": 204, "args": [61581, 5, 6, 5]}, {
                    "wordOffset": 28,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61582, 5, 29, 65517, 5]
                }, {"wordOffset": 34, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 36,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 37, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61569,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 204, "args": [61570, 1, 8, 1]}, {
                    "wordOffset": 6,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61583, 6, 65493, 6]
                }, {"wordOffset": 11, "opcode": 16, "mask": 204, "args": [61585, 6, 65493, 6]}, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61573, 5, 65486, 5]
                }, {"wordOffset": 21, "opcode": 16, "mask": 204, "args": [61575, 5, 65486, 5]}, {
                    "wordOffset": 26,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61576, 5, 65486, 5]
                }, {"wordOffset": 31, "opcode": 16, "mask": 204, "args": [61578, 5, 65486, 5]}, {
                    "wordOffset": 36,
                    "opcode": 16,
                    "mask": 136,
                    "args": [61571, 65513]
                }, {"wordOffset": 39, "opcode": 16, "mask": 136, "args": [61572, 65513]}, {
                    "wordOffset": 42,
                    "opcode": 0,
                    "mask": 2,
                    "args": [240]
                }, {"wordOffset": 44, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61570,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61571, 32767]}]
            }, {
                "index": 3,
                "id": 61571,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61570]}, {
                    "wordOffset": 3,
                    "opcode": 3,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 3, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 4,
                "id": 61572,
                "headerWord": 17,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61572]}, {
                    "wordOffset": 3,
                    "opcode": 3,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 4, "opcode": 2, "mask": 2, "args": [15]}, {
                    "wordOffset": 6,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 15]
                }, {"wordOffset": 9, "opcode": 3, "mask": 32, "args": [1]}, {
                    "wordOffset": 11,
                    "opcode": 2,
                    "mask": 2,
                    "args": [15]
                }, {"wordOffset": 13, "opcode": 3, "mask": 32, "args": [1]}, {
                    "wordOffset": 15,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 15]
                }]
            }, {
                "index": 5,
                "id": 61573,
                "headerWord": 20,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61568]}, {
                    "wordOffset": 3,
                    "opcode": 16,
                    "mask": 196,
                    "args": [61574, 2, 2]
                }, {"wordOffset": 7, "opcode": 4, "mask": 76, "args": [2, 29, 60]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 78,
                    "args": [1, 29, 60, 60]
                }, {"wordOffset": 16, "opcode": 4, "mask": 100, "args": [1, 32767, 60]}, {
                    "wordOffset": 20,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 54, 60, 60]
                }, {"wordOffset": 26, "opcode": 4, "mask": 108, "args": [2, 32767, 65507, 60]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 110,
                    "args": [1, 32767, 29, 60, 60]
                }, {"wordOffset": 37, "opcode": 4, "mask": 100, "args": [1, 32767, 60]}, {
                    "wordOffset": 41,
                    "opcode": 5,
                    "mask": 102,
                    "args": [2, 32767, 60, 60]
                }]
            }, {
                "index": 6,
                "id": 61574,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61568, 1, 32767]}]
            }, {
                "index": 7,
                "id": 61575,
                "headerWord": 18,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61569]}, {
                    "wordOffset": 3,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 29, 60]
                }, {"wordOffset": 7, "opcode": 5, "mask": 110, "args": [2, 29, 54, 60, 60]}, {
                    "wordOffset": 13,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65507, 60]
                }, {"wordOffset": 18, "opcode": 5, "mask": 110, "args": [1, 32767, 29, 60, 60]}, {
                    "wordOffset": 24,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 60]
                }, {"wordOffset": 28, "opcode": 5, "mask": 102, "args": [2, 32767, 60, 60]}, {
                    "wordOffset": 33,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 29, 60]
                }, {"wordOffset": 38, "opcode": 5, "mask": 110, "args": [1, 32767, 29, 60, 60]}]
            }, {
                "index": 8,
                "id": 61576,
                "headerWord": 20,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61568]}, {
                    "wordOffset": 3,
                    "opcode": 16,
                    "mask": 196,
                    "args": [61577, 2, 2]
                }, {"wordOffset": 7, "opcode": 4, "mask": 76, "args": [2, 65507, 60]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 110,
                    "args": [1, 54, 29, 60, 60]
                }, {"wordOffset": 17, "opcode": 4, "mask": 100, "args": [1, 32767, 60]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 102,
                    "args": [2, 32767, 60, 60]
                }, {"wordOffset": 26, "opcode": 4, "mask": 108, "args": [2, 32767, 29, 60]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 110,
                    "args": [1, 32767, 29, 60, 60]
                }, {"wordOffset": 37, "opcode": 4, "mask": 100, "args": [1, 32767, 60]}, {
                    "wordOffset": 41,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 54, 60, 60]
                }]
            }, {
                "index": 9,
                "id": 61577,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 162, "args": [61568, 1, 32767]}]
            }, {
                "index": 10,
                "id": 61578,
                "headerWord": 18,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61569]}, {
                    "wordOffset": 3,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65507, 60]
                }, {"wordOffset": 7, "opcode": 5, "mask": 102, "args": [2, 29, 60, 60]}, {
                    "wordOffset": 12,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 29, 60]
                }, {"wordOffset": 17, "opcode": 5, "mask": 110, "args": [1, 32767, 29, 60, 60]}, {
                    "wordOffset": 23,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 60]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [2, 32767, 54, 60, 60]}, {
                    "wordOffset": 33,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65507, 60]
                }, {"wordOffset": 38, "opcode": 5, "mask": 110, "args": [1, 32767, 29, 60, 60]}]
            }, {
                "index": 11,
                "id": 61579,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61570, 32767]}]
            }, {
                "index": 12,
                "id": 61580,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61572, 32767]}]
            }, {
                "index": 13,
                "id": 61581,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61568, 32767]}]
            }, {
                "index": 14,
                "id": 61582,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61569, 32767]}]
            }, {
                "index": 15,
                "id": 61583,
                "headerWord": 19,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 128, "args": [61584]}, {
                    "wordOffset": 3,
                    "opcode": 4,
                    "mask": 76,
                    "args": [2, 65507, 60]
                }, {"wordOffset": 7, "opcode": 5, "mask": 110, "args": [1, 54, 29, 60, 60]}, {
                    "wordOffset": 13,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 60]
                }, {"wordOffset": 17, "opcode": 5, "mask": 102, "args": [2, 32767, 60, 60]}, {
                    "wordOffset": 22,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 29, 60]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [1, 32767, 29, 60, 60]}, {
                    "wordOffset": 33,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 60]
                }, {"wordOffset": 37, "opcode": 5, "mask": 110, "args": [2, 32767, 54, 60, 60]}]
            }, {
                "index": 16,
                "id": 61584,
                "headerWord": 55,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [30, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 12,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 16, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 23, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 26,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 30, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 33,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 32767]
                }, {"wordOffset": 36, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 39,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 43, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 46,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 50, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 53,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 57, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 60,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 64, "opcode": 29, "mask": 40, "args": [30, 32767]}, {
                    "wordOffset": 67,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 71, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 74,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 78, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 81,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 85, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 88,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 92, "opcode": 5, "mask": 34, "args": [32767, 10]}]
            }, {
                "index": 17,
                "id": 61585,
                "headerWord": 19,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 128, "args": [61586]}, {
                    "wordOffset": 3,
                    "opcode": 4,
                    "mask": 76,
                    "args": [2, 29, 60]
                }, {"wordOffset": 7, "opcode": 5, "mask": 78, "args": [1, 29, 60, 60]}, {
                    "wordOffset": 12,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 60]
                }, {"wordOffset": 16, "opcode": 5, "mask": 110, "args": [2, 32767, 54, 60, 60]}, {
                    "wordOffset": 22,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65507, 60]
                }, {"wordOffset": 27, "opcode": 5, "mask": 110, "args": [1, 32767, 29, 60, 60]}, {
                    "wordOffset": 33,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 60]
                }, {"wordOffset": 37, "opcode": 5, "mask": 102, "args": [2, 32767, 60, 60]}]
            }, {
                "index": 18,
                "id": 61586,
                "headerWord": 55,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 33, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 34,
                    "args": [32767, 10]
                }, {"wordOffset": 13, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 34,
                    "args": [32767, 10]
                }, {"wordOffset": 20, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 24,
                    "opcode": 29,
                    "mask": 40,
                    "args": [30, 32767]
                }, {"wordOffset": 27, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 30,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 34, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 44,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 48, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 51,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 55, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 58,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 62, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 65,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 69, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 72,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 76, "opcode": 5, "mask": 34, "args": [32767, 10]}, {
                    "wordOffset": 79,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 83, "opcode": 29, "mask": 40, "args": [33, 32767]}, {
                    "wordOffset": 86,
                    "opcode": 5,
                    "mask": 34,
                    "args": [32767, 10]
                }, {"wordOffset": 89, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 93,
                    "opcode": 5,
                    "mask": 34,
                    "args": [32767, 10]
                }]
            }]
        }
    ],
    "doll": [
        {
            "variantIndex": 0,
            "baseId": 61696,
            "scripts": [{
                "index": 0,
                "id": 61696,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61697,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61699, 26, 12]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [80]
                }, {"wordOffset": 11, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 12,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61698,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61696, 32767]}]
            }, {
                "index": 3,
                "id": 61699,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 14, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 25,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 27, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 35, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 39,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61696,
            "scripts": [{
                "index": 0,
                "id": 61696,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61697,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61698, 1, 65534, 65531, 1]
                }, {"wordOffset": 7, "opcode": 16, "mask": 168, "args": [61699, 19, 8]}, {
                    "wordOffset": 11,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 13, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 14,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61698,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61696, 32767]}]
            }, {
                "index": 3,
                "id": 61699,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61696,
            "scripts": [{
                "index": 0,
                "id": 61696,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61697,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61699, 4, 14]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [90]
                }, {"wordOffset": 11, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 12,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61698,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61696, 32767]}]
            }, {
                "index": 3,
                "id": 61699,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 26, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 4, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65510, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 35,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 39, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 43,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 45, "opcode": 4, "mask": 100, "args": [1, 32767, 20]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 108,
                    "args": [2, 32767, 4, 20]
                }, {"wordOffset": 54, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 62, "opcode": 4, "mask": 108, "args": [2, 32767, 26, 20]}, {
                    "wordOffset": 67,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 71, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 75,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 79, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61696,
            "scripts": [{
                "index": 0,
                "id": 61696,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61697,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61699, 24, 18]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 11, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 12,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61698,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61696, 32767]}]
            }, {
                "index": 3,
                "id": 61699,
                "headerWord": 87,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [35, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [35, 2, 5]}]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61696,
            "scripts": [{
                "index": 0,
                "id": 61696,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61698, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61697,
                "headerWord": 17,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61699, 65534, 65531]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61700, 26, 12]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [120]
                }, {"wordOffset": 11, "opcode": 16, "mask": 170, "args": [61701, 18, 65512, 20]}, {
                    "wordOffset": 16,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61702, 34, 65512]
                }, {"wordOffset": 20, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 22,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 23, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61698,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61696, 32767]}]
            }, {
                "index": 3,
                "id": 61699,
                "headerWord": 14,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61696]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [35]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 8,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 10, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 15, "opcode": 2, "mask": 2, "args": [32767]}]
            }, {
                "index": 4,
                "id": 61700,
                "headerWord": 69,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 8, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 10,
                    "args": [1, 10]
                }, {"wordOffset": 8, "opcode": 5, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 11,
                    "opcode": 29,
                    "mask": 40,
                    "args": [42, 8]
                }, {"wordOffset": 14, "opcode": 4, "mask": 14, "args": [65520, 10, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 8, 5]
                }, {"wordOffset": 22, "opcode": 29, "mask": 42, "args": [47, 8, 10]}, {
                    "wordOffset": 26,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 8, 10]
                }, {"wordOffset": 30, "opcode": 29, "mask": 42, "args": [47, 8, 10]}, {
                    "wordOffset": 34,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 8, 10]
                }, {"wordOffset": 38, "opcode": 29, "mask": 42, "args": [38, 8, 5]}, {
                    "wordOffset": 42,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 46, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 49,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65524, 5]
                }, {"wordOffset": 53, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65528, 5]
                }, {"wordOffset": 62, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 66,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65532, 5]
                }, {"wordOffset": 70, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 5]}, {
                    "wordOffset": 75,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 5]
                }, {"wordOffset": 78, "opcode": 5, "mask": 38, "args": [32767, 5, 5]}, {
                    "wordOffset": 82,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 7]
                }, {"wordOffset": 87, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 91,
                    "opcode": 29,
                    "mask": 40,
                    "args": [30, 2]
                }, {"wordOffset": 94, "opcode": 5, "mask": 10, "args": [1, 10]}, {
                    "wordOffset": 97,
                    "opcode": 5,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 100, "opcode": 5, "mask": 10, "args": [1, 10]}, {
                    "wordOffset": 103,
                    "opcode": 5,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 106, "opcode": 5, "mask": 10, "args": [1, 10]}, {
                    "wordOffset": 109,
                    "opcode": 5,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 112, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 115,
                    "opcode": 27,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 116, "opcode": 5, "mask": 10, "args": [1, 10]}, {
                    "wordOffset": 119,
                    "opcode": 5,
                    "mask": 34,
                    "args": [1, 10]
                }]
            }, {
                "index": 5,
                "id": 61701,
                "headerWord": 18,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61697]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 12,
                    "args": [4096, 5]
                }, {"wordOffset": 6, "opcode": 4, "mask": 76, "args": [2, 65532, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 78,
                    "args": [1, 65528, 10, 10]
                }, {"wordOffset": 15, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 110,
                    "args": [1, 32767, 65520, 10, 10]
                }, {"wordOffset": 25, "opcode": 4, "mask": 108, "args": [1, 32767, 65532, 5]}, {
                    "wordOffset": 30,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65512, 10, 5]
                }, {"wordOffset": 36, "opcode": 10, "mask": 38, "args": [4096, 5, 5]}]
            }, {
                "index": 6,
                "id": 61702,
                "headerWord": 18,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 160, "args": [61697, 1]}, {
                    "wordOffset": 4,
                    "opcode": 10,
                    "mask": 12,
                    "args": [4096, 5]
                }, {"wordOffset": 7, "opcode": 4, "mask": 76, "args": [2, 65532, 10]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 78,
                    "args": [1, 65528, 10, 10]
                }, {"wordOffset": 16, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 20,
                    "opcode": 5,
                    "mask": 110,
                    "args": [1, 32767, 65520, 10, 10]
                }, {"wordOffset": 26, "opcode": 4, "mask": 108, "args": [1, 32767, 65532, 5]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65512, 10, 5]
                }, {"wordOffset": 37, "opcode": 10, "mask": 38, "args": [4096, 5, 5]}]
            }]
        }
    ],
    "panda-car": [
        {
            "variantIndex": 0,
            "baseId": 61824,
            "scripts": [{
                "index": 0,
                "id": 61824,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61825,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61827, 26, 14]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [80]
                }, {"wordOffset": 11, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 12,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61826,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61824, 32767]}]
            }, {
                "index": 3,
                "id": 61827,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 14, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 25,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 27, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 35, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 39,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61824,
            "scripts": [{
                "index": 0,
                "id": 61824,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61825,
                "headerWord": 13,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 16, "mask": 136, "args": [61828, 65513]}, {
                    "wordOffset": 8,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61827, 10, 65514, 65515, 10]
                }, {"wordOffset": 14, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 16,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 17, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61826,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61824, 32767]}]
            }, {
                "index": 3,
                "id": 61827,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61825, 32767]}]
            }, {
                "index": 4,
                "id": 61828,
                "headerWord": 33,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 41, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 45,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 48, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 50,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 53, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 55,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61824,
            "scripts": [{
                "index": 0,
                "id": 61824,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61825,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61827, 12, 18]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [90]
                }, {"wordOffset": 11, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 12,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61826,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61824, 32767]}]
            }, {
                "index": 3,
                "id": 61827,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 100, "args": [1, 26, 20]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 76,
                    "args": [2, 2, 20]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 65510, 20]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 35,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 39, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}, {
                    "wordOffset": 43,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 45, "opcode": 4, "mask": 100, "args": [1, 32767, 20]}, {
                    "wordOffset": 49,
                    "opcode": 5,
                    "mask": 108,
                    "args": [2, 32767, 2, 20]
                }, {"wordOffset": 54, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 62, "opcode": 4, "mask": 108, "args": [2, 32767, 26, 20]}, {
                    "wordOffset": 67,
                    "opcode": 5,
                    "mask": 100,
                    "args": [1, 32767, 20]
                }, {"wordOffset": 71, "opcode": 29, "mask": 42, "args": [42, 32767, 10]}, {
                    "wordOffset": 75,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 10]
                }, {"wordOffset": 79, "opcode": 29, "mask": 42, "args": [30, 32767, 5]}]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61824,
            "scripts": [{
                "index": 0,
                "id": 61824,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61825,
                "headerWord": 11,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61826, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 16, "mask": 168, "args": [61827, 24, 16]}, {
                    "wordOffset": 9,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 11, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 12,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61826,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61824, 32767]}]
            }, {
                "index": 3,
                "id": 61827,
                "headerWord": 87,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [35, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65532, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 8, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [35, 2, 5]}]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61824,
            "scripts": [{
                "index": 0,
                "id": 61824,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61827, 65530, 65524]
                }, {"wordOffset": 5, "opcode": 0, "mask": 2, "args": [1]}, {
                    "wordOffset": 7,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 8, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61825,
                "headerWord": 23,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61829, 65518]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61830, 6, 65508]
                }, {
                    "wordOffset": 8,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61828, 10, 65520, 65509, 10]
                }, {"wordOffset": 14, "opcode": 4, "mask": 44, "args": [32767, 65524, 60]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 46,
                    "args": [6, 12, 60, 80]
                }, {"wordOffset": 23, "opcode": 4, "mask": 44, "args": [32767, 16, 120]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 120, 140]
                }, {"wordOffset": 31, "opcode": 4, "mask": 36, "args": [32767, 100]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 6, 100, 100]
                }, {"wordOffset": 39, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 40,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61826,
                "headerWord": 23,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61829, 65518]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 168,
                    "args": [61830, 6, 65508]
                }, {
                    "wordOffset": 8,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61828, 10, 65520, 65509, 10]
                }, {"wordOffset": 14, "opcode": 4, "mask": 44, "args": [32767, 65524, 60]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 46,
                    "args": [6, 12, 60, 80]
                }, {"wordOffset": 23, "opcode": 4, "mask": 44, "args": [32767, 16, 120]}, {
                    "wordOffset": 27,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 120, 140]
                }, {"wordOffset": 31, "opcode": 4, "mask": 36, "args": [32767, 100]}, {
                    "wordOffset": 34,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 6, 100, 100]
                }, {"wordOffset": 39, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 40,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 3,
                "id": 61827,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61824, 32767]}]
            }, {
                "index": 4,
                "id": 61828,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61825, 32767]}]
            }, {
                "index": 5,
                "id": 61829,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61824]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 10]}]
            }, {
                "index": 6,
                "id": 61830,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 2, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 10,
                    "args": [65535, 10]
                }, {"wordOffset": 8, "opcode": 5, "mask": 34, "args": [65535, 10]}]
            }]
        }
    ],
    "waterfall": [
        {
            "variantIndex": 0,
            "baseId": 61952,
            "scripts": [{
                "index": 0,
                "id": 61952,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 22,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 23, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61953,
                "headerWord": 19,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 16, "mask": 236, "args": [61958, 60, 65512, 29, 60]}, {
                    "wordOffset": 26,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61959, 60, 40, 42, 60]
                }, {"wordOffset": 32, "opcode": 0, "mask": 2, "args": [80]}, {
                    "wordOffset": 34,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 35, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61954,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61952, 32767]}]
            }, {
                "index": 3,
                "id": 61955,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61954, 32767]}]
            }, {
                "index": 4,
                "id": 61956,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61953]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 40,
                    "args": [1638, 1638]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }]
            }, {
                "index": 5,
                "id": 61957,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61955]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3276, 4096, 20]
                }, {"wordOffset": 7, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 12, "opcode": 10, "mask": 44, "args": [4096, 3276, 20]}, {
                    "wordOffset": 16,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 19, "opcode": 2, "mask": 2, "args": [10]}]
            }, {
                "index": 6,
                "id": 61958,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 15, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 23, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 26,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 28, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 36, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }, {
                "index": 7,
                "id": 61959,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 7,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 11, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 61952,
            "scripts": [{
                "index": 0,
                "id": 61952,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 22,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 23, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61953,
                "headerWord": 19,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 16, "mask": 236, "args": [61958, 60, 34, 65523, 60]}, {
                    "wordOffset": 26,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61959, 60, 65512, 30, 60]
                }, {"wordOffset": 32, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 34,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 35, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61954,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61952, 32767]}]
            }, {
                "index": 3,
                "id": 61955,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61954, 32767]}]
            }, {
                "index": 4,
                "id": 61956,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61953]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 40,
                    "args": [1638, 1638]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }]
            }, {
                "index": 5,
                "id": 61957,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61955]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3276, 4096, 20]
                }, {"wordOffset": 7, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 12, "opcode": 10, "mask": 44, "args": [4096, 3276, 20]}, {
                    "wordOffset": 16,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 19, "opcode": 2, "mask": 2, "args": [10]}]
            }, {
                "index": 6,
                "id": 61958,
                "headerWord": 29,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 40, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 42,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 45, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 47,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }, {
                "index": 7,
                "id": 61959,
                "headerWord": 7,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 61952,
            "scripts": [{
                "index": 0,
                "id": 61952,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 22,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 23, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61953,
                "headerWord": 19,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 16, "mask": 236, "args": [61958, 60, 24, 31, 60]}, {
                    "wordOffset": 26,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61959, 60, 65520, 32, 60]
                }, {"wordOffset": 32, "opcode": 0, "mask": 2, "args": [120]}, {
                    "wordOffset": 34,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 35, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61954,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61952, 32767]}]
            }, {
                "index": 3,
                "id": 61955,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61954, 32767]}]
            }, {
                "index": 4,
                "id": 61956,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61953]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 40,
                    "args": [1638, 1638]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }]
            }, {
                "index": 5,
                "id": 61957,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61955]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3276, 4096, 20]
                }, {"wordOffset": 7, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 12, "opcode": 10, "mask": 44, "args": [4096, 3276, 20]}, {
                    "wordOffset": 16,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 19, "opcode": 2, "mask": 2, "args": [10]}]
            }, {
                "index": 6,
                "id": 61958,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 6, "mask": 34, "args": [65526, 10]}, {
                    "wordOffset": 10,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65526, 10]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 10, 10]}, {
                    "wordOffset": 27,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 35,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 36, "opcode": 4, "mask": 44, "args": [32767, 11, 2]}, {
                    "wordOffset": 40,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 5]
                }, {"wordOffset": 44, "opcode": 4, "mask": 100, "args": [1, 11, 10]}, {
                    "wordOffset": 48,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 52, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 56,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65526, 10]
                }, {"wordOffset": 61, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 65,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 69, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 70,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65525, 2]
                }, {"wordOffset": 74, "opcode": 29, "mask": 42, "args": [47, 32767, 5]}]
            }, {
                "index": 7,
                "id": 61959,
                "headerWord": 43,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65526, 15]
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [42, 32767, 7]}, {
                    "wordOffset": 16,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 8]
                }, {"wordOffset": 20, "opcode": 4, "mask": 108, "args": [2, 32767, 10, 10]}, {
                    "wordOffset": 25,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 29, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 33,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 34, "opcode": 4, "mask": 44, "args": [32767, 11, 2]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 5]
                }, {"wordOffset": 42, "opcode": 4, "mask": 100, "args": [1, 11, 10]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 50, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 54,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65526, 10]
                }, {"wordOffset": 59, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 63,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 67, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 68,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65525, 2]
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [47, 32767, 5]}, {
                    "wordOffset": 76,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 32767, 5]
                }]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 61952,
            "scripts": [{
                "index": 0,
                "id": 61952,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 22,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 23, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61953,
                "headerWord": 19,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 16, "mask": 236, "args": [61958, 60, 24, 31, 60]}, {
                    "wordOffset": 26,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61959, 60, 65516, 32, 60]
                }, {"wordOffset": 32, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 34,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 35, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 61954,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61952, 32767]}]
            }, {
                "index": 3,
                "id": 61955,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61954, 32767]}]
            }, {
                "index": 4,
                "id": 61956,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61953]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 40,
                    "args": [1638, 1638]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }]
            }, {
                "index": 5,
                "id": 61957,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61955]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3276, 4096, 20]
                }, {"wordOffset": 7, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 12, "opcode": 10, "mask": 44, "args": [4096, 3276, 20]}, {
                    "wordOffset": 16,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 19, "opcode": 2, "mask": 2, "args": [10]}]
            }, {
                "index": 6,
                "id": 61958,
                "headerWord": 87,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [35, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65534, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65532, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65534, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 2, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 4, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 2, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [35, 2, 5]}]
            }, {
                "index": 7,
                "id": 61959,
                "headerWord": 87,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }, {"wordOffset": 14, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 7]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 25,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 29, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 7]
                }, {"wordOffset": 37, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 44, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 48, "opcode": 4, "mask": 108, "args": [1, 32767, 2, 5]}, {
                    "wordOffset": 53,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 59, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 62,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 4, 5]
                }, {"wordOffset": 67, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 72,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 75, "opcode": 4, "mask": 108, "args": [1, 32767, 2, 5]}, {
                    "wordOffset": 80,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 86, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 90,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 95, "opcode": 4, "mask": 108, "args": [1, 32767, 65534, 5]}, {
                    "wordOffset": 100,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 106, "opcode": 4, "mask": 108, "args": [2, 32767, 65532, 5]}, {
                    "wordOffset": 111,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 114, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 119,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65534, 5]
                }, {"wordOffset": 124, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 127,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 133, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 137,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 142, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 143,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 146, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 150,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 154, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 158,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 162, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 166,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 169, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 173,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 61952,
            "scripts": [{
                "index": 0,
                "id": 61952,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61955, 50, 28, 50]
                }, {"wordOffset": 20, "opcode": 0, "mask": 2, "args": [20]}, {
                    "wordOffset": 22,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 23, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 1,
                "id": 61953,
                "headerWord": 21,
                "commands": [{"wordOffset": 1, "opcode": 16, "mask": 136, "args": [61954, 65526]}, {
                    "wordOffset": 4,
                    "opcode": 16,
                    "mask": 236,
                    "args": [61956, 30, 65535, 65530, 30]
                }, {"wordOffset": 10, "opcode": 16, "mask": 204, "args": [61957, 40, 22, 40]}, {
                    "wordOffset": 15,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61958, 40, 65526, 40]
                }, {"wordOffset": 20, "opcode": 16, "mask": 204, "args": [61955, 50, 28, 50]}, {
                    "wordOffset": 25,
                    "opcode": 16,
                    "mask": 204,
                    "args": [61959, 20, 18, 20]
                }, {"wordOffset": 30, "opcode": 16, "mask": 236, "args": [61960, 60, 47, 41, 60]}, {
                    "wordOffset": 36,
                    "opcode": 0,
                    "mask": 2,
                    "args": [120]
                }, {"wordOffset": 38, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 39,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 61954,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61952, 32767]}]
            }, {
                "index": 3,
                "id": 61955,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [61954, 32767]}]
            }, {
                "index": 4,
                "id": 61956,
                "headerWord": 9,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61953]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 40,
                    "args": [1638, 1638]
                }, {"wordOffset": 6, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }]
            }, {
                "index": 5,
                "id": 61957,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61955]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3276, 4096, 20]
                }, {"wordOffset": 7, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 12, "opcode": 10, "mask": 44, "args": [4096, 3276, 20]}, {
                    "wordOffset": 16,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 19, "opcode": 2, "mask": 2, "args": [10]}]
            }, {
                "index": 6,
                "id": 61958,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [61956]}, {
                    "wordOffset": 3,
                    "opcode": 10,
                    "mask": 44,
                    "args": [3276, 4096, 20]
                }, {"wordOffset": 7, "opcode": 2, "mask": 34, "args": [1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 2,
                    "mask": 2,
                    "args": [10]
                }, {"wordOffset": 12, "opcode": 10, "mask": 44, "args": [4096, 3276, 20]}, {
                    "wordOffset": 16,
                    "opcode": 2,
                    "mask": 34,
                    "args": [1, 10]
                }, {"wordOffset": 19, "opcode": 2, "mask": 2, "args": [10]}]
            }, {
                "index": 7,
                "id": 61959,
                "headerWord": 7,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [32, 4, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 10,
                    "args": [65535, 10]
                }, {"wordOffset": 8, "opcode": 5, "mask": 34, "args": [65535, 10]}]
            }, {
                "index": 8,
                "id": 61960,
                "headerWord": 23,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 108, "args": [1, 41, 11, 32767]}, {
                    "wordOffset": 6,
                    "opcode": 36,
                    "mask": 32,
                    "args": [10]
                }, {"wordOffset": 8, "opcode": 5, "mask": 10, "args": [65535, 10]}, {
                    "wordOffset": 11,
                    "opcode": 5,
                    "mask": 34,
                    "args": [65535, 10]
                }, {"wordOffset": 14, "opcode": 5, "mask": 10, "args": [65535, 10]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 34,
                    "args": [65535, 10]
                }, {"wordOffset": 20, "opcode": 29, "mask": 40, "args": [40, 12]}, {
                    "wordOffset": 23,
                    "opcode": 36,
                    "mask": 32,
                    "args": [12]
                }, {"wordOffset": 25, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 26,
                    "opcode": 4,
                    "mask": 10,
                    "args": [1, 10]
                }, {"wordOffset": 29, "opcode": 4, "mask": 34, "args": [1, 10]}]
            }]
        }
    ],
    "swing": [
        {
            "variantIndex": 0,
            "baseId": 62080,
            "scripts": [{
                "index": 0,
                "id": 62080,
                "headerWord": 15,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 26, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 27,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 62081,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62085, 60, 32, 30, 60]
                }, {"wordOffset": 30, "opcode": 16, "mask": 236, "args": [62086, 60, 65506, 30, 60]}, {
                    "wordOffset": 36,
                    "opcode": 0,
                    "mask": 2,
                    "args": [80]
                }, {"wordOffset": 38, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 39,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 62082,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62080, 32767]}]
            }, {
                "index": 3,
                "id": 62083,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62081, 32767]}]
            }, {
                "index": 4,
                "id": 62084,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62082, 32767]}]
            }, {
                "index": 5,
                "id": 62085,
                "headerWord": 25,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 14, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 25,
                    "opcode": 36,
                    "mask": 32,
                    "args": [13]
                }, {"wordOffset": 27, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 31,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 35, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}, {
                    "wordOffset": 39,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }]
            }, {
                "index": 6,
                "id": 62086,
                "headerWord": 9,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 12, "opcode": 5, "mask": 38, "args": [32767, 1, 10]}]
            }]
        },
        {
            "variantIndex": 1,
            "baseId": 62080,
            "scripts": [{
                "index": 0,
                "id": 62080,
                "headerWord": 15,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 26, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 27,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 62081,
                "headerWord": 23,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {
                    "wordOffset": 18,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62085, 20, 65533, 65526, 20]
                }, {"wordOffset": 24, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 30,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62085, 40, 34, 65526, 40]
                }, {"wordOffset": 36, "opcode": 16, "mask": 236, "args": [62086, 15, 65518, 9, 15]}, {
                    "wordOffset": 42,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62087, 30, 18, 9, 30]
                }, {"wordOffset": 48, "opcode": 0, "mask": 2, "args": [140]}, {
                    "wordOffset": 50,
                    "opcode": 32,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 51, "opcode": 26, "mask": 32, "args": [65535]}]
            }, {
                "index": 2,
                "id": 62082,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62080, 32767]}]
            }, {
                "index": 3,
                "id": 62083,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62081, 32767]}]
            }, {
                "index": 4,
                "id": 62084,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62082, 32767]}]
            }, {
                "index": 5,
                "id": 62085,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62083, 32767]}]
            }, {
                "index": 6,
                "id": 62086,
                "headerWord": 29,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [36, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 9, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 17, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 21,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 25, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 29,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }, {"wordOffset": 33, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 37,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 40, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 42,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 5]
                }, {"wordOffset": 45, "opcode": 30, "mask": 2, "args": [10]}, {
                    "wordOffset": 47,
                    "opcode": 30,
                    "mask": 34,
                    "args": [5, 10]
                }]
            }, {
                "index": 7,
                "id": 62087,
                "headerWord": 7,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 5, "mask": 42, "args": [32767, 1, 10]}, {
                    "wordOffset": 10,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 1, 10]
                }]
            }]
        },
        {
            "variantIndex": 2,
            "baseId": 62080,
            "scripts": [{
                "index": 0,
                "id": 62080,
                "headerWord": 15,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 26, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 27,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 62081,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62085, 60, 65518, 30, 60]
                }, {"wordOffset": 30, "opcode": 16, "mask": 236, "args": [62086, 60, 18, 30, 60]}, {
                    "wordOffset": 36,
                    "opcode": 0,
                    "mask": 2,
                    "args": [120]
                }, {"wordOffset": 38, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 39,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 62082,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62080, 32767]}]
            }, {
                "index": 3,
                "id": 62083,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62081, 32767]}]
            }, {
                "index": 4,
                "id": 62084,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62082, 32767]}]
            }, {
                "index": 5,
                "id": 62085,
                "headerWord": 43,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 32,
                    "args": [1]
                }, {"wordOffset": 7, "opcode": 6, "mask": 34, "args": [65526, 10]}, {
                    "wordOffset": 10,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65526, 10]
                }, {"wordOffset": 14, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 18,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 22, "opcode": 4, "mask": 108, "args": [2, 32767, 10, 10]}, {
                    "wordOffset": 27,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 31, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 35,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 36, "opcode": 4, "mask": 44, "args": [32767, 11, 2]}, {
                    "wordOffset": 40,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 5]
                }, {"wordOffset": 44, "opcode": 4, "mask": 100, "args": [1, 11, 10]}, {
                    "wordOffset": 48,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 52, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 56,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65526, 10]
                }, {"wordOffset": 61, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 65,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 69, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 70,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65525, 2]
                }, {"wordOffset": 74, "opcode": 29, "mask": 42, "args": [47, 32767, 5]}]
            }, {
                "index": 6,
                "id": 62086,
                "headerWord": 43,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 36, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 13, "mask": 32, "args": [1]}, {
                    "wordOffset": 8,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 65526, 15]
                }, {"wordOffset": 12, "opcode": 29, "mask": 42, "args": [42, 32767, 7]}, {
                    "wordOffset": 16,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 8]
                }, {"wordOffset": 20, "opcode": 4, "mask": 108, "args": [2, 32767, 10, 10]}, {
                    "wordOffset": 25,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 29, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 33,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 34, "opcode": 4, "mask": 44, "args": [32767, 11, 2]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [35, 32767, 5]
                }, {"wordOffset": 42, "opcode": 4, "mask": 100, "args": [1, 11, 10]}, {
                    "wordOffset": 46,
                    "opcode": 29,
                    "mask": 42,
                    "args": [42, 32767, 5]
                }, {"wordOffset": 50, "opcode": 29, "mask": 42, "args": [43, 32767, 5]}, {
                    "wordOffset": 54,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65526, 10]
                }, {"wordOffset": 59, "opcode": 29, "mask": 42, "args": [42, 32767, 5]}, {
                    "wordOffset": 63,
                    "opcode": 29,
                    "mask": 42,
                    "args": [43, 32767, 5]
                }, {"wordOffset": 67, "opcode": 13, "mask": 0, "args": []}, {
                    "wordOffset": 68,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65525, 2]
                }, {"wordOffset": 72, "opcode": 29, "mask": 42, "args": [47, 32767, 5]}, {
                    "wordOffset": 76,
                    "opcode": 29,
                    "mask": 42,
                    "args": [46, 32767, 5]
                }]
            }]
        },
        {
            "variantIndex": 3,
            "baseId": 62080,
            "scripts": [{
                "index": 0,
                "id": 62080,
                "headerWord": 15,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 26, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 27,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 62081,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62084, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62085, 60, 65512, 30, 60]
                }, {"wordOffset": 30, "opcode": 16, "mask": 236, "args": [62086, 60, 24, 30, 60]}, {
                    "wordOffset": 36,
                    "opcode": 0,
                    "mask": 2,
                    "args": [140]
                }, {"wordOffset": 38, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 39,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 62082,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62080, 32767]}]
            }, {
                "index": 3,
                "id": 62083,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62081, 32767]}]
            }, {
                "index": 4,
                "id": 62084,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62082, 32767]}]
            }, {
                "index": 5,
                "id": 62085,
                "headerWord": 87,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [38, 32767, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 9, "opcode": 29, "mask": 42, "args": [35, 2, 5]}, {
                    "wordOffset": 13,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 16, "opcode": 5, "mask": 46, "args": [32767, 65534, 5, 7]}, {
                    "wordOffset": 21,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 24, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 28,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 31, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 7]}, {
                    "wordOffset": 36,
                    "opcode": 29,
                    "mask": 40,
                    "args": [35, 2]
                }, {"wordOffset": 39, "opcode": 5, "mask": 38, "args": [32767, 5, 8]}, {
                    "wordOffset": 43,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 44, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 47,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65534, 5]
                }, {"wordOffset": 52, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 58,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 61, "opcode": 4, "mask": 108, "args": [2, 32767, 65532, 5]}, {
                    "wordOffset": 66,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 71, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 74,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65534, 5]
                }, {"wordOffset": 79, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 85,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 89, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 94,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 2, 5]
                }, {"wordOffset": 99, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 105,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 4, 5]
                }, {"wordOffset": 110, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 113,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 118, "opcode": 4, "mask": 108, "args": [1, 32767, 2, 5]}, {
                    "wordOffset": 123,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 126, "opcode": 5, "mask": 110, "args": [2, 32767, 65532, 5, 5]}, {
                    "wordOffset": 132,
                    "opcode": 4,
                    "mask": 100,
                    "args": [2, 32767, 5]
                }, {"wordOffset": 136, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 141,
                    "opcode": 0,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 142, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 145,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 149, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 153,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 157, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 161,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 165, "opcode": 4, "mask": 36, "args": [32767, 10]}, {
                    "wordOffset": 168,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 172, "opcode": 29, "mask": 42, "args": [35, 2, 5]}]
            }, {
                "index": 6,
                "id": 62086,
                "headerWord": 87,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 38, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 10,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }, {"wordOffset": 14, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 17,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65534, 5, 7]
                }, {"wordOffset": 22, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 25,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 29, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 32,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 7]
                }, {"wordOffset": 37, "opcode": 29, "mask": 40, "args": [34, 2]}, {
                    "wordOffset": 40,
                    "opcode": 5,
                    "mask": 38,
                    "args": [32767, 5, 8]
                }, {"wordOffset": 44, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 45,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 48, "opcode": 4, "mask": 108, "args": [1, 32767, 2, 5]}, {
                    "wordOffset": 53,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 59, "opcode": 29, "mask": 40, "args": [35, 2]}, {
                    "wordOffset": 62,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 4, 5]
                }, {"wordOffset": 67, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 72,
                    "opcode": 29,
                    "mask": 40,
                    "args": [33, 2]
                }, {"wordOffset": 75, "opcode": 4, "mask": 108, "args": [1, 32767, 2, 5]}, {
                    "wordOffset": 80,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 86, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 90,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 95, "opcode": 4, "mask": 108, "args": [1, 32767, 65534, 5]}, {
                    "wordOffset": 100,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 106, "opcode": 4, "mask": 108, "args": [2, 32767, 65532, 5]}, {
                    "wordOffset": 111,
                    "opcode": 29,
                    "mask": 40,
                    "args": [34, 2]
                }, {"wordOffset": 114, "opcode": 5, "mask": 102, "args": [1, 32767, 5, 5]}, {
                    "wordOffset": 119,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 65534, 5]
                }, {"wordOffset": 124, "opcode": 29, "mask": 40, "args": [33, 2]}, {
                    "wordOffset": 127,
                    "opcode": 5,
                    "mask": 110,
                    "args": [2, 32767, 65532, 5, 5]
                }, {"wordOffset": 133, "opcode": 4, "mask": 100, "args": [2, 32767, 5]}, {
                    "wordOffset": 137,
                    "opcode": 5,
                    "mask": 102,
                    "args": [1, 32767, 5, 5]
                }, {"wordOffset": 142, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 143,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 146, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 150,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 10]
                }, {"wordOffset": 154, "opcode": 4, "mask": 44, "args": [32767, 1, 10]}, {
                    "wordOffset": 158,
                    "opcode": 29,
                    "mask": 42,
                    "args": [30, 2, 5]
                }, {"wordOffset": 162, "opcode": 29, "mask": 42, "args": [35, 2, 10]}, {
                    "wordOffset": 166,
                    "opcode": 4,
                    "mask": 36,
                    "args": [32767, 10]
                }, {"wordOffset": 169, "opcode": 29, "mask": 42, "args": [30, 2, 5]}, {
                    "wordOffset": 173,
                    "opcode": 29,
                    "mask": 42,
                    "args": [34, 2, 5]
                }]
            }]
        },
        {
            "variantIndex": 4,
            "baseId": 62080,
            "scripts": [{
                "index": 0,
                "id": 62080,
                "headerWord": 15,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62089, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62089, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 0,
                    "mask": 2,
                    "args": [1]
                }, {"wordOffset": 26, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 27,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 1,
                "id": 62081,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62082, 1, 65532, 1]
                }, {"wordOffset": 6, "opcode": 16, "mask": 236, "args": [62083, 50, 38, 65532, 50]}, {
                    "wordOffset": 12,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62084, 10, 65517, 65526, 10]
                }, {"wordOffset": 18, "opcode": 16, "mask": 236, "args": [62087, 30, 18, 65526, 30]}, {
                    "wordOffset": 24,
                    "opcode": 16,
                    "mask": 236,
                    "args": [62091, 15, 65518, 8, 15]
                }, {"wordOffset": 30, "opcode": 16, "mask": 236, "args": [62092, 35, 18, 10, 35]}, {
                    "wordOffset": 36,
                    "opcode": 0,
                    "mask": 2,
                    "args": [240]
                }, {"wordOffset": 38, "opcode": 32, "mask": 0, "args": []}, {
                    "wordOffset": 39,
                    "opcode": 26,
                    "mask": 32,
                    "args": [65535]
                }]
            }, {
                "index": 2,
                "id": 62082,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62080, 32767]}]
            }, {
                "index": 3,
                "id": 62083,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62081, 32767]}]
            }, {
                "index": 4,
                "id": 62084,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [62082]}, {
                    "wordOffset": 3,
                    "opcode": 16,
                    "mask": 228,
                    "args": [62086, 10, 16, 10]
                }, {"wordOffset": 8, "opcode": 2, "mask": 2, "args": [5]}, {
                    "wordOffset": 10,
                    "opcode": 16,
                    "mask": 204,
                    "args": [62085, 15, 16, 15]
                }, {"wordOffset": 15, "opcode": 2, "mask": 34, "args": [1, 15]}, {
                    "wordOffset": 18,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 20, "opcode": 2, "mask": 34, "args": [2, 15]}]
            }, {
                "index": 5,
                "id": 62085,
                "headerWord": 2,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62084, 15]}]
            }, {
                "index": 6,
                "id": 62086,
                "headerWord": 10,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [62083]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [1, 15]}, {
                    "wordOffset": 8,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 10, "opcode": 2, "mask": 34, "args": [2, 15]}]
            }, {
                "index": 7,
                "id": 62087,
                "headerWord": 15,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [62082]}, {
                    "wordOffset": 3,
                    "opcode": 16,
                    "mask": 228,
                    "args": [62088, 15, 16, 15]
                }, {"wordOffset": 8, "opcode": 27, "mask": 0, "args": []}, {
                    "wordOffset": 9,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 11, "opcode": 2, "mask": 34, "args": [3, 10]}, {
                    "wordOffset": 14,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 16, "opcode": 2, "mask": 34, "args": [4, 10]}]
            }, {
                "index": 8,
                "id": 62088,
                "headerWord": 11,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 128, "args": [62083]}, {
                    "wordOffset": 3,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 5, "opcode": 2, "mask": 34, "args": [3, 10]}, {
                    "wordOffset": 8,
                    "opcode": 2,
                    "mask": 2,
                    "args": [5]
                }, {"wordOffset": 10, "opcode": 2, "mask": 34, "args": [4, 10]}]
            }, {
                "index": 9,
                "id": 62089,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62082, 32767]}]
            }, {
                "index": 10,
                "id": 62090,
                "headerWord": 3,
                "commands": [{"wordOffset": 1, "opcode": 1, "mask": 130, "args": [62083, 32767]}]
            }, {
                "index": 11,
                "id": 62091,
                "headerWord": 55,
                "commands": [{"wordOffset": 1, "opcode": 28, "mask": 44, "args": [41, 8, 32767]}, {
                    "wordOffset": 5,
                    "opcode": 13,
                    "mask": 0,
                    "args": []
                }, {"wordOffset": 6, "opcode": 4, "mask": 46, "args": [32767, 65532, 5, 5]}, {
                    "wordOffset": 11,
                    "opcode": 4,
                    "mask": 108,
                    "args": [2, 32767, 65528, 5]
                }, {"wordOffset": 16, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 19,
                    "opcode": 5,
                    "mask": 110,
                    "args": [1, 32767, 65532, 5, 10]
                }, {"wordOffset": 25, "opcode": 4, "mask": 108, "args": [1, 32767, 4, 10]}, {
                    "wordOffset": 30,
                    "opcode": 29,
                    "mask": 40,
                    "args": [38, 8]
                }, {"wordOffset": 33, "opcode": 5, "mask": 46, "args": [32767, 2, 5, 5]}, {
                    "wordOffset": 38,
                    "opcode": 29,
                    "mask": 42,
                    "args": [41, 8, 5]
                }, {"wordOffset": 42, "opcode": 4, "mask": 44, "args": [32767, 2, 5]}, {
                    "wordOffset": 46,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 65532, 5, 10]
                }, {"wordOffset": 51, "opcode": 4, "mask": 100, "args": [1, 32767, 5]}, {
                    "wordOffset": 55,
                    "opcode": 5,
                    "mask": 102,
                    "args": [2, 32767, 5, 5]
                }, {"wordOffset": 60, "opcode": 0, "mask": 0, "args": []}, {
                    "wordOffset": 61,
                    "opcode": 4,
                    "mask": 46,
                    "args": [32767, 65532, 5, 5]
                }, {"wordOffset": 66, "opcode": 4, "mask": 108, "args": [2, 32767, 65528, 5]}, {
                    "wordOffset": 71,
                    "opcode": 29,
                    "mask": 40,
                    "args": [44, 8]
                }, {"wordOffset": 74, "opcode": 5, "mask": 110, "args": [1, 32767, 65526, 5, 10]}, {
                    "wordOffset": 80,
                    "opcode": 4,
                    "mask": 108,
                    "args": [1, 32767, 4, 10]
                }, {"wordOffset": 85, "opcode": 29, "mask": 40, "args": [38, 8]}, {
                    "wordOffset": 88,
                    "opcode": 5,
                    "mask": 46,
                    "args": [32767, 2, 5, 5]
                }, {"wordOffset": 93, "opcode": 29, "mask": 42, "args": [41, 8, 5]}, {
                    "wordOffset": 97,
                    "opcode": 4,
                    "mask": 44,
                    "args": [32767, 2, 5]
                }, {"wordOffset": 101, "opcode": 5, "mask": 46, "args": [32767, 65532, 5, 10]}, {
                    "wordOffset": 106,
                    "opcode": 4,
                    "mask": 100,
                    "args": [1, 32767, 5]
                }, {"wordOffset": 110, "opcode": 5, "mask": 102, "args": [2, 32767, 5, 5]}]
            }, {
                "index": 12,
                "id": 62092,
                "headerWord": 19,
                "commands": [{
                    "wordOffset": 1,
                    "opcode": 28,
                    "mask": 108,
                    "args": [1, 45, 32767, 32767]
                }, {"wordOffset": 6, "opcode": 4, "mask": 8, "args": [65535]}, {
                    "wordOffset": 8,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 12, "opcode": 4, "mask": 0, "args": []}, {
                    "wordOffset": 13,
                    "opcode": 5,
                    "mask": 34,
                    "args": [32767, 5]
                }, {"wordOffset": 16, "opcode": 4, "mask": 8, "args": [1]}, {
                    "wordOffset": 18,
                    "opcode": 5,
                    "mask": 42,
                    "args": [32767, 65535, 10]
                }, {"wordOffset": 22, "opcode": 4, "mask": 0, "args": []}, {
                    "wordOffset": 23,
                    "opcode": 5,
                    "mask": 34,
                    "args": [32767, 5]
                }]
            }]
        }
    ]
}
